'use client';

import { useEffect, useState } from 'react';
import { FloralDivider } from './Ornaments';
import styles from './Countdown.module.css';

function computeTimeLeft(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {
      hasStarted: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    hasStarted: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export default function Countdown({ targetIso }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const targetMs = new Date(targetIso).getTime();

    const update = () => {
      const next = computeTimeLeft(targetMs);
      setTimeLeft(next);
      return next.hasStarted;
    };

    const alreadyStarted = update();
    if (alreadyStarted) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      const done = update();
      if (done) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [targetIso]);

  const units = [
    { key: 'days', label: 'Days', value: timeLeft ? padTwo(timeLeft.days) : '--' },
    { key: 'hours', label: 'Hours', value: timeLeft ? padTwo(timeLeft.hours) : '--' },
    {
      key: 'minutes',
      label: 'Minutes',
      value: timeLeft ? padTwo(timeLeft.minutes) : '--',
    },
    {
      key: 'seconds',
      label: 'Seconds',
      value: timeLeft ? padTwo(timeLeft.seconds) : '--',
    },
  ];

  return (
    <section
      className={styles.section}
      aria-labelledby="rd-countdown-heading"
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Insha&apos;Allah</p>
        <h2 id="rd-countdown-heading" className={styles.heading}>
          Counting Down to the Nikkah
        </h2>

        <div className={styles.dividerSpacing}>
          <FloralDivider tone="gold" />
        </div>

        {timeLeft?.hasStarted ? (
          <div className={styles.startedBanner} role="status" aria-live="polite">
            <p className={styles.startedTitle}>
              Alhamdulillah — The Nikkah Ceremony Has Begun
            </p>
            <p className={styles.startedSub}>
              May Allah bless Dilfa &amp; Rinas with eternal love, barakah, and peace.
            </p>
          </div>
        ) : (
          <div
            className={styles.grid}
            role="timer"
            aria-label="Countdown to Nikkah Ceremony"
          >
            {units.map((unit) => (
              <div key={unit.key} className={styles.unitCard}>
                <span className={styles.value}>{unit.value}</span>
                <span className={styles.label}>{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
