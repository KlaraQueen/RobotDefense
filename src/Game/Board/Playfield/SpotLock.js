export default function SpotLock({ round }) {
  return (
    <svg viewBox="0 0 64 64" width="75%" height="75%" style={{display:"block",margin:"auto"}} aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#102b37" stroke="#f6bc54" strokeWidth="3" />
      <path d="M22 28V21a10 10 0 0 1 20 0v7" fill="none" stroke="#ffe199" strokeWidth="5" />
      <rect x="14" y="24" width="36" height="28" rx="7" fill="#ffc65b" />
      <text x="32" y="45" textAnchor="middle" fill="#142e38" fontSize="21" fontWeight="900">{round}</text>
    </svg>
  );
}
