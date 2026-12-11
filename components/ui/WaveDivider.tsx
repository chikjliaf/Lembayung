type WaveDividerProps = {
  className?: string; // atur warna dengan text-..., contoh: text-babyblue
  flip?: boolean;
};

export default function WaveDivider({ className = "", flip = false }: WaveDividerProps) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`-mb-px block h-10 w-full md:h-16 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path
        fill="currentColor"
        d="M0,40 C180,80 360,0 540,30 C720,60 900,80 1080,40 C1260,0 1360,20 1440,40 L1440,80 L0,80 Z"
      />
    </svg>
  );
}