import {
  Cormorant_Garamond,
  Playfair_Display,
  Great_Vibes,
  Amiri,
} from 'next/font/google';
import './rinas-dilfa/styles/rinas-dilfa.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://www.weddinginvitelik.ink'),
  title: 'Rinas & Dilfa — Nikkah Ceremony | 20 December 2026',
  description:
    'With the blessings of Allah, Mr. Mahir and Mrs. Sabitha cordially invite you to their daughter Dilfa & Rinas’s Nikkah Ceremony on Sunday, 20 December 2026 at 11:00 AM at HILL VIEW Convention Center.',
  alternates: {
    canonical: 'https://www.weddinginvitelik.ink/rinas-dilfa',
  },
  openGraph: {
    title: 'Rinas & Dilfa — Nikkah Ceremony Invitation',
    description:
      'Sunday, 20 December 2026 at 11:00 AM • HILL VIEW Convention Center. Your presence and duas will make our day more special.',
    url: 'https://www.weddinginvitelik.ink/rinas-dilfa',
    siteName: 'WeddingInvitelik',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rinas & Dilfa — Nikkah Ceremony | 20.12.2026',
    description:
      'Mr. Mahir and Mrs. Sabitha invite you to the Nikkah Ceremony of Dilfa & Rinas on Sunday, 20 December 2026 at 11:00 AM.',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4B0915',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <div
          className={`rinas-dilfa-page rd-root ${cormorant.variable} ${playfair.variable} ${greatVibes.variable} ${amiri.variable}`}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
