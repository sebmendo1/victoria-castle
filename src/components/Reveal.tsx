interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Use "li" inside a list so no wrapper div breaks the list semantics. */
  as?: "div" | "li";
}

/**
 * Marks a block for the entrance animation. Timing and triggering are owned by
 * RevealController, which runs one shared observer for the whole page.
 */
export function Reveal({ children, className = "", as = "div" }: RevealProps) {
  const Tag = as;

  return <Tag className={`reveal ${className}`.trim()}>{children}</Tag>;
}
