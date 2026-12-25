// Pixel-font section heading. Pass `color` to override the page accent.
export default function SectionLabel({ color, children, style }) {
  return (
    <h2 className="px sec-label" style={{ ...(color ? { "--accent": color } : null), ...style }}>
      {children}
    </h2>
  );
}
