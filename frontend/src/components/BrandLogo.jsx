export default function BrandLogo({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className="shrink-0 transition-transform duration-state-change group-hover:scale-105"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#142D4E" />
      <path
        d="M10 22.5L16.5 16L20.5 20L26.5 13.5"
        stroke="#70B9E8"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 13.5H26.5V18"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="22.5" r="2" fill="#FFFFFF" />
    </svg>
  );
}
