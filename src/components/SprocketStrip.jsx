export default function SprocketStrip() {
  const holes = Array.from({ length: 24 });
  return (
    <div className="sprocket-strip" aria-hidden="true">
      {holes.map((_, i) => (
        <span key={i} className="hole" />
      ))}
    </div>
  );
}
