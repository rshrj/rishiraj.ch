/**
 * One row of the site's asymmetric Swiss grid: a narrow left column (3/12) for
 * labels and metadata, a wide right column (9/12) for content. Stacks on small
 * screens. With no `aside`, content still starts at column 4 so every page
 * shares the same left edge for body text.
 */
export default function Row({
  aside,
  children,
  className = "",
  asideClassName = "",
}: {
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  asideClassName?: string;
}) {
  return (
    <div className={`grid gap-y-4 lg:grid-cols-12 lg:gap-x-8 ${className}`}>
      {aside && (
        <div className={`lg:col-span-3 ${asideClassName}`}>{aside}</div>
      )}
      <div className="min-w-0 lg:col-span-9 lg:col-start-4">{children}</div>
    </div>
  );
}
