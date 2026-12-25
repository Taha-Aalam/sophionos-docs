/**
 * SophionOS "Mandorla, Opened" mark. Reused from the landing page
 * (src/components/brand/Logo.tsx) so both sites share the same geometry.
 * The reversed cut (wall 20, seam 30) is for dark grounds.
 */
export type LogoProps = {
  size?: number;
  className?: string;
  title?: string;
};

const REVERSED_PATHS = [
  "M113 18.04 A122.1 122.1 0 0 0 44.01 128 A122.1 122.1 0 0 0 113 237.96 L113 216.27 A104 104 0 0 1 64 128 A104 104 0 0 1 113 39.73 Z",
  "M143 18.04 A122.1 122.1 0 0 1 211.99 128 A122.1 122.1 0 0 1 143 237.96 L143 216.27 A104 104 0 0 0 192 128 A104 104 0 0 0 143 39.73 Z",
];

export function Logo({ size = 20, className, title = "SophionOS" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      <g fill="currentColor">
        {REVERSED_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
