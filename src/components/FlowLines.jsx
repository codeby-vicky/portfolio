export default function FlowLines() {
  return (
    <svg
      className="flow"
      viewBox="0 0 1440 850"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <linearGradient id="ribbon" x1="0" x2="1">
          <stop
            stopColor="#818cf8"
            stopOpacity="0"
          />

          <stop
            offset=".34"
            stopColor="#7167ed"
            stopOpacity=".28"
          />

          <stop
            offset=".68"
            stopColor="#9188ff"
            stopOpacity=".75"
          />

          <stop
            offset="1"
            stopColor="#2bd9f7"
          />
        </linearGradient>
      </defs>

      <g
        stroke="url(#ribbon)"
        strokeWidth=".9"
      >
        {Array.from({ length: 42 }, (_, i) => (
          <path
            key={i}
            d={`M-60 ${716 + i * 4}
              C340 ${545 + i * 8}
              432 ${1020 - i * 5}
              832 ${590 + i * 4}
              S1180 ${-30 + i * 13}
              1540 ${255 - i * 5}`}
          />
        ))}
      </g>
    </svg>
  );
}