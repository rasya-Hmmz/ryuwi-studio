import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0a0b0f',
          borderRadius: '9px',
          border: '1.5px solid #d6b483',
          color: '#e7cca1',
          fontSize: 18,
          fontWeight: 700,
          fontFamily: 'serif',
        }}
      >
        R
      </div>
    ),
    { ...size }
  );
}
