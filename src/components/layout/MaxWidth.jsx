export default function MaxWidth({ className = "", children, ...props }) {
  return <div className={`mx-auto w-full max-w-7xl ${className}`} {...props}>{children}</div>;
}