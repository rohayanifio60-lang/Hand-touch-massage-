import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Official WhatsApp brand icon vector mark (single-color inherit or explicit color).
 */
export function WhatsAppOfficialIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34a9.97 9.97 0 0 0 4.92 1.29h.01c5.52 0 10.02-4.49 10.02-10.02 0-2.68-1.04-5.19-2.93-7.08A9.95 9.95 0 0 0 12.04 2Zm0 18.29h-.01a8.29 8.29 0 0 1-4.23-1.16l-.3-.18-3.04.8.81-2.96-.2-.31a8.27 8.27 0 0 1-1.27-4.45c0-4.58 3.73-8.31 8.32-8.31 2.22 0 4.3.87 5.87 2.44a8.25 8.25 0 0 1 2.43 5.87c0 4.58-3.73 8.31-8.38 8.31Zm4.56-6.22c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.57.12-.17.25-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.06-.39-2.01-1.24-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.03 2.59c.12.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

/**
 * Refined geometric lotus-leaf emblem for HandTouch Massage & Spa.
 * Clean symmetrical botanical strokes — zero AI sparkle/star motifs.
 */
export function BotanicalMark({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M16 5C12.5 10.5 12.5 17 16 23C19.5 17 19.5 10.5 16 5Z" />
      <path d="M16 23C11.2 21.6 7.5 17.5 6.5 12C11.3 13 14.5 16.5 16 23Z" />
      <path d="M16 23C20.8 21.6 24.5 17.5 25.5 12C20.7 13 17.5 16.5 16 23Z" />
      <path d="M9 26.5H23" />
    </svg>
  );
}
