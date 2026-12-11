type StickerProps = { className?: string };

export function Sun({ className = "" }: StickerProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#fffdf5" stroke="#590a1c" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="12" fill="#fcea9c" stroke="#590a1c" strokeWidth="2.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1="32" y1="9" x2="32" y2="15"
          stroke="#590a1c" strokeWidth="2.5" strokeLinecap="round"
          transform={`rotate(${a} 32 32)`}
        />
      ))}
    </svg>
  );
}

export function Butterfly({ className = "" }: StickerProps) {
  const garis = { stroke: "#590a1c", strokeWidth: 2.5, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 32 C20 8 4 14 8 30 C10 40 22 42 32 32Z" fill="#a8d4f9" {...garis} />
      <path d="M32 32 C44 8 60 14 56 30 C54 40 42 42 32 32Z" fill="#fcea9c" {...garis} />
      <path d="M32 34 C22 40 14 52 22 56 C28 58 32 46 32 34Z" fill="#fcea9c" {...garis} />
      <path d="M32 34 C42 40 50 52 42 56 C36 58 32 46 32 34Z" fill="#a8d4f9" {...garis} />
      <path d="M32 24 V44" stroke="#590a1c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}