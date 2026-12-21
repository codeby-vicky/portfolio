// Abstract engineering diagrams, drawn from each project's data flow.
const drawings = {
  "dina-vasool": (
    <g>
      {[0, 1, 2].map((n) => (
        <g key={n} transform={`translate(${n * 67 - 68} ${-n * 18})`}>
          <path d="M-24 -10v52l24 12 24-12v-52" fill="var(--ink)" />
          <path d="M0 2v52M-24-10l24-12 24 12L0 2Z" fill="currentColor" fillOpacity=".28" />
          <path d="M-24 4 0 16 24 4M-24 18 0 30 24 18M-24 32 0 44 24 32" opacity=".6" />
        </g>
      ))}
      <path d="M-106-28 -54-54 -27-42 55-82m-18-2 18 2-6 15" strokeWidth="3" />
    </g>
  ),
  nexora: (
    <g>
      {[0, 60, 120, 180, 240, 300].map((n) => (
        <g key={n} transform={`rotate(${n})`}>
          <path d="M0 -28V-66L32 -49 58 -33" />
          <circle cy="-66" r="7" fill="var(--ink)" />
          <circle cy="-46" r="2.5" fill="currentColor" />
        </g>
      ))}
      <path d="M0-33 29-17V17L0 33-29 17V-17Z" fill="currentColor" fillOpacity=".15" />
      <path d="M0-20 7-6 20 0 7 6 0 20-7 6-20 0-7-6Z" fill="currentColor" />
    </g>
  ),
  "dwie-ai": (
    <g>
      {[-22, 0, 22].map((x, i) => (
        <g key={i} transform={`translate(${x} ${-x * 0.42}) skewY(-10)`}>
          <rect x="-42" y="-54" width="84" height="108" rx="7" fill="var(--ink)" />
          <path d="M-26-32H0M-26-14H26M-26-4H14M-26 7H26M-26 18H6" strokeWidth="3" />
        </g>
      ))}
      <path d="M-103 14H112" strokeWidth="3" />
      <path d="M-103 6V22M112 6V22" />
    </g>
  ),
  heisenparser: (
    <g>
      <path d="M0-60V-30M-58 0V-30H58V0M-58 0V34H-102V60M-58 34H-16V60M58 0V34H102V60M58 34H31V60" />
      {[
        [0, -60],
        [-58, 0],
        [58, 0],
        [-102, 60],
        [-16, 60],
        [31, 60],
        [102, 60],
      ].map(([x, y]) => (
        <rect key={x} x={x - 15} y={y - 11} width="30" height="22" rx="6" fill="var(--ink)" />
      ))}
      <path d="M-7-60H7M-65 0H-51M51 0H65" strokeWidth="3" />
    </g>
  ),
};
export default function ProjectArt({ id }) {
  return (
    <div aria-hidden="true" className={"art " + id}>
      <svg
        viewBox="-230 -96 460 192"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path
          d="M-220 0H-136L-112-24M-205 20H-135L-104 51M220 0H136L112-24M205 20H135L104 51"
          opacity=".44"
        />
        {drawings[id]}
      </svg>
    </div>
  );
}
