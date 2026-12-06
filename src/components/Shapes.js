// Decorative SVG shapes — purely visual, hidden from assistive tech.

export function Flower({ className = "", fill = "currentColor" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill={fill}>
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse key={r} cx="50" cy="26" rx="15" ry="24" transform={`rotate(${r} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="12" fill="#ffe58a" stroke="#2b1633" strokeWidth="3" />
    </svg>
  );
}

export function Star({ className = "", fill = "currentColor" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z"
        fill={fill}
      />
    </svg>
  );
}

export function Squiggle({ className = "" }) {
  return (
    <svg viewBox="0 0 300 24" className={className} aria-hidden="true" preserveAspectRatio="none">
      <path
        d="M2 14 C 22 2, 42 2, 62 12 S 102 22, 122 12 S 162 2, 182 12 S 222 22, 242 12 S 282 2, 298 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Heart({ className = "", fill = "currentColor" }) {
  return (
    <svg viewBox="0 0 100 92" className={className} aria-hidden="true">
      <path
        d="M50 90 C20 68 2 50 2 28 C2 12 14 2 28 2 C38 2 46 8 50 16 C54 8 62 2 72 2 C86 2 98 12 98 28 C98 50 80 68 50 90Z"
        fill={fill}
      />
    </svg>
  );
}

export function Blob({ className = "", fill = "currentColor" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path
        fill={fill}
        d="M44.7,-58.5C57.1,-48.5,66,-33.7,70.8,-17.4C75.6,-1.1,76.3,16.6,69.4,30.9C62.5,45.2,48,56,32.4,63.5C16.8,71,0.1,75.2,-17.4,73.1C-34.9,71,-53.2,62.6,-63.7,48.6C-74.2,34.6,-76.9,15,-73.2,-2.6C-69.5,-20.2,-59.4,-35.8,-46.1,-45.9C-32.8,-56,-16.4,-60.6,0.3,-61C17,-61.4,32.3,-68.5,44.7,-58.5Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}
