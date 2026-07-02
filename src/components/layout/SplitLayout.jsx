export default function SplitLayout({ className = "", children, ...props }) {
  return (
    <div className={`grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12 ${className}`} {...props}>
      {children}
    </div>
  );
}