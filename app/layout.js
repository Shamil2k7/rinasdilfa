export const metadata = {
  metadataBase: new URL('https://www.weddinginvitelik.ink'),
  title: 'WeddingInvitelik — Bespoke Digital Wedding Invitations',
  description: 'Curated digital wedding invitations on weddinginvitelik.ink.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
