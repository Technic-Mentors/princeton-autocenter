import { motion } from "framer-motion";

/** Diagonal red/blue stripe accent used on dark promotional sections. */
export function DiagonalAccent({ className = "" }) {
  return (
    <svg
      className={`absolute pointer-events-none select-none ${className}`}
      width="420"
      height="420"
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
    >
      <motion.rect
        x="260"
        y="-60"
        width="70"
        height="560"
        transform="rotate(18 260 -60)"
        fill="#174FC5"
        fillOpacity="0.22"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
      <motion.rect
        x="330"
        y="-60"
        width="36"
        height="560"
        transform="rotate(18 330 -60)"
        fill="#E53935"
        fillOpacity="0.28"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.1 }}
      />
    </svg>
  );
}

/** Subtle animated rotating gear/ring used as background texture. */
export function RingAccent({ className = "" }) {
  return (
    <motion.svg
      className={`absolute pointer-events-none select-none ${className}`}
      width="320"
      height="320"
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
    >
      <circle cx="160" cy="160" r="150" stroke="#174FC5" strokeOpacity="0.12" strokeWidth="2" strokeDasharray="4 10" />
      <circle cx="160" cy="160" r="110" stroke="#E53935" strokeOpacity="0.1" strokeWidth="2" strokeDasharray="2 8" />
    </motion.svg>
  );
}

/** Road-line SVG divider between sections. */
export function RoadLine({ className = "" }) {
  return (
    <svg
      className={`w-full h-auto ${className}`}
      viewBox="0 0 1200 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line x1="0" y1="12" x2="1200" y2="12" stroke="#174FC5" strokeOpacity="0.15" strokeWidth="2" strokeDasharray="24 16" />
    </svg>
  );
}

/** Curved wave divider that transitions a dark hero into a light section below. */
export function WaveDivider({ className = "", fill = "#F5F7FB" }) {
  return (
    <svg
      className={`absolute bottom-0 left-0 w-full ${className}`}
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0,90 C360,10 1080,90 1440,20 L1440,90 L0,90 Z" fill={fill} />
    </svg>
  );
}

/** Checkered flag corner accent for automotive/racing feel. */
export function CheckeredCorner({ className = "" }) {
  const squares = [];
  const size = 14;
  const cols = 6;
  const rows = 6;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 2 === 0) {
        squares.push(
          <rect
            key={`${r}-${c}`}
            x={c * size}
            y={r * size}
            width={size}
            height={size}
            fill="currentColor"
          />
        );
      }
    }
  }
  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      width={cols * size}
      height={rows * size}
      viewBox={`0 0 ${cols * size} ${rows * size}`}
      aria-hidden="true"
    >
      {squares}
    </svg>
  );
}
