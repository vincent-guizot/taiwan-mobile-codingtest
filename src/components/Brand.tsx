export function Brand() {
  return (
    <a className="brand" href="#" aria-label="orbit, kembali ke atas">
      <svg
        className="brand-mark"
        width="33"
        height="33"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="20"
          cy="20"
          rx="17"
          ry="8"
          transform="rotate(-38 20 20)"
          stroke="currentColor"
          strokeWidth="2.3"
        />
        <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="2.3" />
        <circle cx="32" cy="10" r="3.2" fill="currentColor" />
      </svg>
      <span>
        orbit<span className="brand-dot">.</span>
      </span>
    </a>
  );
}
