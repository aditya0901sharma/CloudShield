import React from 'react';

export const BrandMark = ({ size = 30 }) => (
  <div
    style={{ width: size, height: size }}
    className="rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm ring-1 ring-blue-500/30"
  >
    <svg
      width={Math.round(size * 0.62)}
      height={Math.round(size * 0.62)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2.75L19.5 5.9V11.8C19.5 16.55 16.32 20.74 12 22C7.68 20.74 4.5 16.55 4.5 11.8V5.9L12 2.75Z"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.75 12.1L11 14.35L15.5 9.75"
        stroke="#BFDBFE"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);
