export default function RotatingBadge({ text, className = "", children, id = "circle-path" }) {
  return (
    <div className={`grid place-items-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-ink font-display text-[17px] font-bold uppercase tracking-[0.2em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}
