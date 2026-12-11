/**
 * Decorative falling snow. Flake positions are derived from the index so the
 * server and client render the same markup.
 */
export default function Snowfall() {
  return (
    <div className="absolute inset-0 z-[5] overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${(i * 37) % 100}%`,
            width: `${3 + (i % 4)}px`,
            height: `${3 + (i % 4)}px`,
            opacity: 0.35 + (i % 5) * 0.12,
            animationDuration: `${9 + (i % 7) * 1.5}s`,
            animationDelay: `-${(i * 13) % 17}s`,
          }}
        />
      ))}
    </div>
  );
}
