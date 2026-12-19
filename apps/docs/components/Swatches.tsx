export const SWATCH_TOKENS = [
  'accent',
  'success',
  'warning',
  'danger',
  'info',
  'bg',
  'surface',
  'border',
] as const;

export function Swatches({ tokens = SWATCH_TOKENS }: { tokens?: readonly string[] }) {
  return (
    <div className="demo-swatches">
      {tokens.map((name) => (
        <div className="demo-swatch" key={name}>
          <span className="demo-swatch__chip" style={{ background: `var(--kern-${name})` }} />
          <span>--kern-{name}</span>
        </div>
      ))}
    </div>
  );
}
