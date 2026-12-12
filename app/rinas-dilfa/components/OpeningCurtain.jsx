'use client';

import { useState } from 'react';
import { MailOpen } from 'lucide-react';
import { RdMonogram } from './Ornaments';
import { INVITATION_DATA } from '../data/invitationData';
import styles from './OpeningCurtain.module.css';

export default function OpeningCurtain({ isOpen, onEnter }) {
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const handleOpen = () => {
    if (isAnimatingOut || !isOpen) return;
    setIsAnimatingOut(true);
    window.setTimeout(() => {
      setIsAnimatingOut(false);
      onEnter();
    }, 780);
  };

  if (!isOpen && !isAnimatingOut) {
    return null;
  }

  return (
    <div
      className={`${styles.overlay} ${
        isAnimatingOut ? styles.overlayClosing : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Rinas and Dilfa Wedding Invitation Cover"
    >
      <div className={styles.latticeBackdrop} aria-hidden="true" />

      <div className={styles.archCard}>
        {/* Scalloped Islamic Arch Frame inspired by Page 1 of the printed card */}
        <svg
          className={styles.archFrameSvg}
          viewBox="0 0 400 600"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="rd-corner-lattice"
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M18 2 L22 14 L34 18 L22 22 L18 34 L14 22 L2 18 L14 14 Z"
                stroke="#C5A16B"
                strokeWidth="0.6"
                strokeOpacity="0.28"
                fill="none"
              />
              <rect
                x="8"
                y="8"
                width="20"
                height="20"
                transform="rotate(45 18 18)"
                stroke="#A77A43"
                strokeWidth="0.5"
                strokeOpacity="0.24"
                fill="none"
              />
            </pattern>
            {/* Mask to keep lattice strictly in the outer corners outside the scalloped arch */}
            <mask id="rd-arch-mask">
              <rect width="400" height="600" fill="white" />
              <path
                d="M200 18
                   C220 42, 245 48, 270 46
                   C282 72, 305 88, 336 92
                   C340 124, 358 148, 384 162
                   L384 438
                   C358 452, 340 476, 336 508
                   C305 512, 282 528, 270 554
                   C245 552, 220 558, 200 582
                   C180 558, 155 552, 130 554
                   C118 528, 95 512, 64 508
                   C60 476, 42 452, 16 438
                   L16 162
                   C42 148, 60 124, 64 92
                   C95 88, 118 72, 130 46
                   C155 48, 180 42, 200 18 Z"
                fill="black"
              />
            </mask>
          </defs>

          {/* Corner Islamic geometric lattice */}
          <rect
            width="400"
            height="600"
            fill="url(#rd-corner-lattice)"
            mask="url(#rd-arch-mask)"
          />

          {/* Scalloped gold arch outline */}
          <path
            d="M200 18
               C220 42, 245 48, 270 46
               C282 72, 305 88, 336 92
               C340 124, 358 148, 384 162
               L384 438
               C358 452, 340 476, 336 508
               C305 512, 282 528, 270 554
               C245 552, 220 558, 200 582
               C180 558, 155 552, 130 554
               C118 528, 95 512, 64 508
               C60 476, 42 452, 16 438
               L16 162
               C42 148, 60 124, 64 92
               C95 88, 118 72, 130 46
               C155 48, 180 42, 200 18 Z"
            stroke="#A77A43"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />

          {/* Subtle inner hairline border */}
          <rect
            x="10"
            y="10"
            width="380"
            height="580"
            rx="16"
            stroke="#C5A16B"
            strokeWidth="0.7"
            strokeOpacity="0.25"
          />
        </svg>

        <div className={styles.content}>
          <button
            type="button"
            className={styles.monogramTrigger}
            onClick={handleOpen}
            aria-label="Open wedding invitation"
          >
            <RdMonogram tone="gold" size="lg" floating />
          </button>

          <p className={styles.coupleLabel}>
            {INVITATION_DATA.couple.coverTitle}
          </p>
          <p className={styles.dateLabel}>
            {INVITATION_DATA.couple.coverDate}
          </p>

          <button
            type="button"
            className={styles.enterButton}
            onClick={handleOpen}
          >
            <MailOpen size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>Enter Invitation</span>
          </button>

          <p className={styles.hintText}>Tap to open</p>
        </div>
      </div>
    </div>
  );
}
