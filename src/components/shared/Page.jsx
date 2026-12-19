// Full-screen section overlay. Sets the section's accent color for everything inside it.
export default function Page({ color, z = 50, children }) {
  return (
    <div className="page" style={{ "--accent": color, zIndex: z }}>
      {children}
    </div>
  );
}
