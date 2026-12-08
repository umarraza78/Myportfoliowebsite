// Soft indigo wash over the light background.
// (The interactive particle network was removed for a cleaner look.)
const ParticlesBackground = () => (
  <div
    aria-hidden="true"
    style={{
      position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
      background: `
        radial-gradient(ellipse 80% 40% at 20% 10%, rgba(79,70,229,0.08) 0%, transparent 60%),
        radial-gradient(ellipse 60% 50% at 80% 80%, rgba(20,20,20,0.04) 0%, transparent 60%),
        radial-gradient(ellipse 100% 60% at 50% 0%,  rgba(79,70,229,0.05) 0%, transparent 70%)
      `,
    }}
  />
);

export default ParticlesBackground;
