import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'Rinas & Dilfa — Nikkah Ceremony | 20 December 2026';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#4B0915',
          backgroundImage:
            'radial-gradient(circle at 50% 45%, #5C0E1C 0%, #31060E 100%)',
          padding: '44px',
          position: 'relative',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '24px',
            left: '24px',
            right: '24px',
            bottom: '24px',
            border: '2px solid #A77A43',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '34px',
            left: '34px',
            right: '34px',
            bottom: '34px',
            border: '1px solid rgba(197, 161, 107, 0.45)',
            display: 'flex',
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '120px',
            height: '150px',
            borderRadius: '60px / 75px',
            border: '2px solid #C5A16B',
            marginBottom: '26px',
            color: '#C5A16B',
            lineHeight: 0.95,
          }}
        >
          <span style={{ fontSize: '46px', fontWeight: 500 }}>R</span>
          <span style={{ fontSize: '46px', fontWeight: 500 }}>D</span>
        </div>

        <div
          style={{
            fontSize: '18px',
            letterSpacing: '6px',
            textTransform: 'uppercase',
            color: '#C5A16B',
            marginBottom: '12px',
          }}
        >
          NIKKAH CEREMONY INVITATION
        </div>

        <div
          style={{
            fontSize: '64px',
            letterSpacing: '5px',
            color: '#F8E9D4',
            marginBottom: '18px',
            fontWeight: 500,
          }}
        >
          DILFA &amp; RINAS
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            color: '#C5A16B',
            fontSize: '22px',
            letterSpacing: '3px',
            marginBottom: '14px',
          }}
        >
          <span>SUNDAY</span>
          <span>•</span>
          <span>20 DECEMBER 2026</span>
          <span>•</span>
          <span>11:00 AM</span>
        </div>

        <div
          style={{
            fontSize: '20px',
            color: '#F8E9D4',
            opacity: 0.9,
            letterSpacing: '1.5px',
          }}
        >
          HILL VIEW Convention Center
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
