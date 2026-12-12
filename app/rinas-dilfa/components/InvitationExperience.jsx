'use client';

import { useEffect, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  X,
} from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { CornerFlourish, FloralDivider, RdMonogram } from './Ornaments';
import OpeningCurtain from './OpeningCurtain';
import Countdown from './Countdown';
import styles from './InvitationExperience.module.css';

const AMBIENT_MOTES = [
  { left: '8%', duration: '15s', delay: '0s' },
  { left: '19%', duration: '18s', delay: '3s' },
  { left: '33%', duration: '14s', delay: '6s' },
  { left: '49%', duration: '17s', delay: '1.5s' },
  { left: '64%', duration: '16s', delay: '4.5s' },
  { left: '78%', duration: '19s', delay: '2s' },
  { left: '89%', duration: '15s', delay: '7s' },
];

function downloadCalendarInvite() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WeddingInvitelik//Rinas and Dilfa//EN',
    'BEGIN:VEVENT',
    'UID:rinas-dilfa-nikkah-20261220@weddinginvitelik.ink',
    'DTSTAMP:20261212T000000Z',
    'DTSTART:20261220T053000Z',
    'DTEND:20261220T083000Z',
    'SUMMARY:Nikkah Ceremony — Dilfa & Rinas',
    `LOCATION:${INVITATION_DATA.event.venueName}`,
    'DESCRIPTION:With the blessings of Allah, Mr. Mahir and Mrs. Sabitha invite you to the Nikkah Ceremony of Dilfa & Rinas.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'rinas-dilfa-nikkah.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function InvitationExperience() {
  const [coverOpen, setCoverOpen] = useState(true);
  const [showLocationPanel, setShowLocationPanel] = useState(false);
  const [copiedVenue, setCopiedVenue] = useState(false);

  // Subtle scroll-triggered fade-in for content sections
  useEffect(() => {
    if (coverOpen) return undefined;

    const nodes = document.querySelectorAll('[data-rd-reveal]');
    if (!nodes.length) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add(styles.revealVisible));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealVisible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '60px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [coverOpen]);

  const handleCopyVenue = async () => {
    try {
      await navigator.clipboard.writeText(INVITATION_DATA.event.venueName);
      setCopiedVenue(true);
      window.setTimeout(() => setCopiedVenue(false), 2200);
    } catch {
      setCopiedVenue(false);
    }
  };

  const hasMapUrl = Boolean(INVITATION_DATA.event.venueMapUrl);

  return (
    <div
      className={`${styles.pageShell} ${
        coverOpen ? styles.pageLocked : styles.pageRevealed
      }`}
    >
      <OpeningCurtain isOpen={coverOpen} onEnter={() => setCoverOpen(false)} />

      {!coverOpen && (
        <div className={styles.ambientLayer} aria-hidden="true">
          {AMBIENT_MOTES.map((mote, index) => (
            <span
              key={index}
              className={styles.ambientMote}
              style={{
                left: mote.left,
                '--mote-duration': mote.duration,
                '--mote-delay': mote.delay,
              }}
            />
          ))}
        </div>
      )}

      {!coverOpen && hasMapUrl && (
        <a
          href={INVITATION_DATA.event.venueMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.floatingLocationBtn}
          aria-label={`View location for ${INVITATION_DATA.event.venueName}`}
        >
          <MapPin size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>Location</span>
        </a>
      )}

      <main className={styles.mainContent} aria-hidden={coverOpen}>
        {/* 1. Main Hero Section */}
        <section className={styles.heroSection} aria-label="Wedding Invitation">
          <div className={styles.heroFrame}>
            <CornerFlourish position="tl" className={styles.cornerTL} />
            <CornerFlourish position="tr" className={styles.cornerTR} />
            <CornerFlourish position="bl" className={styles.cornerBL} />
            <CornerFlourish position="br" className={styles.cornerBR} />

            <div className={styles.heroMonogram}>
              <RdMonogram tone="antique" size="md" floating />
            </div>

            <div className={styles.heroDivider}>
              <FloralDivider tone="antique" />
            </div>

            <div className={styles.bismillahWrap}>
              <p className={styles.bismillahArabic} lang="ar">
                {INVITATION_DATA.bismillah.arabic}
              </p>
              <p className={styles.bismillahEnglish}>
                {INVITATION_DATA.bismillah.transliteration}
              </p>
            </div>

            <p className={styles.hostIntro}>
              <span className={styles.hostNames}>
                {INVITATION_DATA.hosts.names}
              </span>
              <br />
              {INVITATION_DATA.hosts.line}
              <span className={styles.ceremonyHighlight}>
                {INVITATION_DATA.hosts.ceremony}
              </span>
            </p>

            <h1 className={styles.coupleHeading}>
              <span>{INVITATION_DATA.couple.bride}</span>
              <span className={styles.coupleAmp} aria-label="and">
                &amp;
              </span>
              <span>{INVITATION_DATA.couple.groom}</span>
            </h1>

            <p className={styles.inshallah}>{INVITATION_DATA.event.introLabel}</p>

            <div className={styles.dateSplitRow} aria-hidden="true">
              <span className={styles.dateWing}>
                {INVITATION_DATA.event.dayName}
              </span>
              <span className={styles.dateCenterNum}>
                {INVITATION_DATA.event.dayNumber}
              </span>
              <span className={styles.dateWing}>
                {INVITATION_DATA.event.monthName}
              </span>
            </div>

            <p className={styles.dateFullLine}>
              {INVITATION_DATA.event.fullDateUppercase}
            </p>
            <p className={styles.timeLine}>
              {INVITATION_DATA.event.timeDisplay}
            </p>

            <a
              href="#rd-invitation"
              className={styles.scrollCue}
              aria-label="Scroll to invitation details"
            >
              <span>Scroll</span>
              <ChevronDown size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 2. Dedicated Invitation Section */}
        <section
          id="rd-invitation"
          className={styles.invitationSection}
          aria-labelledby="rd-invitation-eyebrow"
        >
          <div
            className={`${styles.invitationCard} ${styles.revealBlock}`}
            data-rd-reveal
          >
            <CornerFlourish position="tl" className={styles.cornerTL} />
            <CornerFlourish position="tr" className={styles.cornerTR} />
            <CornerFlourish position="bl" className={styles.cornerBL} />
            <CornerFlourish position="br" className={styles.cornerBR} />

            <p id="rd-invitation-eyebrow" className={styles.sectionEyebrow}>
              Cordial Invitation
            </p>

            <FloralDivider tone="antique" />

            <p className={styles.invitationQuote}>
              &ldquo;{INVITATION_DATA.invitationMessage}&rdquo;
            </p>

            <FloralDivider tone="antique" />

            <p className={styles.duaLine}>{INVITATION_DATA.duaText}</p>
          </div>
        </section>

        {/* 3. Live Countdown Section */}
        <Countdown targetIso={INVITATION_DATA.event.isoTarget} />

        {/* 4. Wedding Details & Venue Section */}
        <section
          id="rd-details"
          className={styles.detailsSection}
          aria-labelledby="rd-details-heading"
        >
          <div
            className={`${styles.detailsContainer} ${styles.revealBlock}`}
            data-rd-reveal
          >
            <p className={styles.sectionEyebrow}>Save the Date</p>
            <h2 id="rd-details-heading" className={styles.detailsHeading}>
              Ceremony Details
            </h2>

            <FloralDivider tone="antique" />

            <div className={styles.detailsGrid}>
              <article className={styles.detailCard}>
                <div className={styles.iconBadge} aria-hidden="true">
                  <Calendar size={22} strokeWidth={1.6} />
                </div>
                <p className={styles.detailLabel}>Date</p>
                <p className={styles.detailValue}>
                  {INVITATION_DATA.event.fullDateDisplay}
                </p>
              </article>

              <article className={styles.detailCard}>
                <div className={styles.iconBadge} aria-hidden="true">
                  <Clock size={22} strokeWidth={1.6} />
                </div>
                <p className={styles.detailLabel}>Time</p>
                <p className={styles.detailValue}>
                  {INVITATION_DATA.event.timeDisplay}
                </p>
              </article>

              <article className={styles.detailCard}>
                <div className={styles.iconBadge} aria-hidden="true">
                  <MapPin size={22} strokeWidth={1.6} />
                </div>
                <p className={styles.detailLabel}>Venue</p>
                <p className={styles.detailValue}>
                  {INVITATION_DATA.event.venueName}
                </p>
              </article>
            </div>

            <div className={styles.actionsRow}>
              {hasMapUrl ? (
                <a
                  href={INVITATION_DATA.event.venueMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryActionBtn}
                >
                  <MapPin size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>View Location</span>
                  <ExternalLink size={15} strokeWidth={1.7} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className={styles.primaryActionBtn}
                  onClick={() => setShowLocationPanel((prev) => !prev)}
                  aria-expanded={showLocationPanel}
                  aria-controls="rd-venue-panel"
                >
                  <MapPin size={17} strokeWidth={1.7} aria-hidden="true" />
                  <span>View Location</span>
                </button>
              )}

              <button
                type="button"
                className={styles.secondaryActionBtn}
                onClick={downloadCalendarInvite}
              >
                <CalendarPlus size={17} strokeWidth={1.7} aria-hidden="true" />
                <span>Add to Calendar</span>
              </button>
            </div>

            {!hasMapUrl && showLocationPanel && (
              <div
                id="rd-venue-panel"
                className={styles.locationPanel}
                role="region"
                aria-label="Venue location details"
              >
                <div className={styles.locationPanelHeader}>
                  <h3 className={styles.locationPanelTitle}>Venue Details</h3>
                  <button
                    type="button"
                    className={styles.closePanelBtn}
                    onClick={() => setShowLocationPanel(false)}
                    aria-label="Close venue details"
                  >
                    <X size={16} strokeWidth={1.7} />
                  </button>
                </div>

                <p className={styles.locationVenueText}>
                  {INVITATION_DATA.event.venueName}
                </p>
                <p className={styles.locationNote}>
                  {INVITATION_DATA.event.fullDateDisplay} &bull;{' '}
                  {INVITATION_DATA.event.timeDisplay}
                  <br />
                  The exact Google Maps pin will be linked here once the venue
                  location link is provided by the family.
                </p>

                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyVenue}
                >
                  {copiedVenue ? (
                    <>
                      <Check size={15} strokeWidth={1.8} aria-hidden="true" />
                      <span>Venue Name Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} strokeWidth={1.7} aria-hidden="true" />
                      <span>Copy Venue Name</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 5. Closing Section */}
      <footer className={styles.closingSection} aria-hidden={coverOpen}>
        <div
          className={`${styles.closingInner} ${styles.revealBlock}`}
          data-rd-reveal
        >
          <FloralDivider tone="gold" />

          <p className={styles.closingDua}>
            &ldquo;{INVITATION_DATA.closing.message}&rdquo;
          </p>

          <p className={styles.closingCouple}>
            {INVITATION_DATA.closing.couple}
          </p>
          <p className={styles.closingDate}>{INVITATION_DATA.closing.date}</p>

          <RdMonogram tone="gold" size="sm" />
        </div>
      </footer>
    </div>
  );
}
