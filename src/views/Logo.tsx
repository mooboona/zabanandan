// Zabandan logo — an open book with a soft speech-bubble leaf. Pure SVG, no network.
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Zabandan logo">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#2F4B6E" />
      <path
        d="M32 18c-5-4-11-5-16-4v26c5-1 11 0 16 4V18Z"
        fill="#F6F1E3"
      />
      <path
        d="M32 18c5-4 11-5 16-4v26c-5-1-11 0-16 4V18Z"
        fill="#DDEAE0"
      />
      <path d="M32 18v26" stroke="#2F4B6E" strokeWidth="2" />
      <path
        d="M20 26h8M20 31h8M36 26h8M36 31h8"
        stroke="#2F4B6E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="45" cy="44" r="9" fill="#7FA08C" />
      <path
        d="M45 48.5c-2.6 0-4.5-1.6-4.5-3.8 0-2.3 2-3.9 4.5-3.9s4.5 1.6 4.5 3.9c0 2.2-1.9 3.8-4.5 3.8Z"
        fill="#F6F1E3"
        opacity="0.9"
      />
    </svg>
  );
}
