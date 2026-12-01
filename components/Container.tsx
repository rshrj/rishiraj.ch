/** Centered page frame with the site's standard gutters. Content inside is laid
 *  out on the 12-column grid via `Row`. */
export default function Container({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  return (
    <Tag className={`mx-auto w-full max-w-5xl px-6 sm:px-8 ${className}`}>
      {children}
    </Tag>
  );
}
