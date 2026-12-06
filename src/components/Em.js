// Italic serif accent used inside display headings.
export default function Em({ children, className = "" }) {
  return (
    <em className={`font-serif font-normal italic tracking-[-0.01em] ${className}`}>{children}</em>
  );
}
