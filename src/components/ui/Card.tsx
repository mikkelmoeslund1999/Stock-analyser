export default function Card({
  children,
  className = "",
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <div className={`glass-card p-6 ${className}`}>
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </div>
  );
}
