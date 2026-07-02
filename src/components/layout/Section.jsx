export default function Section({ ariaLabel, className = "", children, ...props }) {
  return (
    <section aria-label={ariaLabel} className={`relative w-full overflow-hidden bg-background ${className}`} {...props}>
      {children}
    </section>
  );
}