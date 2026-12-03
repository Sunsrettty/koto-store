export default function ProductIcon({ type, size = 76, color = "#0f172a" }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: color,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (type) {
    case "lamp":
      return (
        <svg {...props}>
          <path d="M22 18h20l5 14H17l5-14z" fill="rgba(255,255,255,0.65)" />
          <path d="M32 32v18" />
          <path d="M20 50h24" />
          <path d="M27 12h10" />
        </svg>
      );
    case "keyboard":
      return (
        <svg {...props}>
          <rect x="8" y="20" width="48" height="24" rx="4" fill="rgba(255,255,255,0.65)" />
          <path d="M14 27h4M22 27h4M30 27h4M38 27h4M46 27h4" />
          <path d="M14 33h4M22 33h4M30 33h4M38 33h4M46 33h4" />
          <path d="M20 39h24" />
        </svg>
      );
    case "mug":
      return (
        <svg {...props}>
          <path d="M16 24h24v20a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V24z" fill="rgba(255,255,255,0.65)" />
          <path d="M40 28h5a5 5 0 0 1 0 10h-5" />
          <path d="M22 15c0 2 2 3 2 5M30 14c0 2 2 3 2 5" />
        </svg>
      );
    case "mat":
      return (
        <svg {...props}>
          <rect x="8" y="18" width="48" height="28" rx="4" fill="rgba(255,255,255,0.65)" />
          <rect x="13" y="23" width="38" height="18" rx="2" strokeDasharray="4 3" />
        </svg>
      );
    case "stand":
      return (
        <svg {...props}>
          <path d="M14 20l20 14h16" fill="none" />
          <path d="M16 44h32" />
          <path d="M26 30l-6 14" />
          <path d="M38 34l4 10" />
        </svg>
      );
    case "speaker":
      return (
        <svg {...props}>
          <rect x="18" y="12" width="28" height="40" rx="6" fill="rgba(255,255,255,0.65)" />
          <circle cx="32" cy="24" r="4" />
          <circle cx="32" cy="39" r="7" />
        </svg>
      );
    case "bottle":
      return (
        <svg {...props}>
          <rect x="25" y="10" width="14" height="6" rx="2" fill="rgba(255,255,255,0.65)" />
          <path d="M23 20a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H27a4 4 0 0 1-4-4V20z" fill="rgba(255,255,255,0.65)" />
          <path d="M23 30h18" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <rect x="12" y="22" width="40" height="20" rx="4" fill="rgba(255,255,255,0.65)" />
          <path d="M20 29h6M31 29h6M42 29h2" />
          <path d="M8 32h4" />
        </svg>
      );
  }
}
