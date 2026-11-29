import { useId } from "react";

interface HoneycombPatternProps {
  className?: string;
  opacity?: number;
  color?: string;
}

const HoneycombPattern = ({
  className,
  opacity = 0.08,
  color = "hsl(42 55% 52%)",
}: HoneycombPatternProps) => {
  const rawId = useId();
  const id = `honeycomb-${rawId.replace(/[^a-zA-Z0-9-_]/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={id} width="64" height="110" patternUnits="userSpaceOnUse">
          <path
            d="M32 2 L58 17 L58 47 L32 62 L6 47 L6 17 Z"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
          <path
            d="M64 32 L90 47 L90 77 L64 92 L38 77 L38 47 Z"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
          <path
            d="M0 32 L26 47 L26 77 L0 92 L-26 77 L-26 47 Z"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
          <path
            d="M32 62 L58 77 L58 107 L32 122 L6 107 L6 77 Z"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  );
};

export default HoneycombPattern;
