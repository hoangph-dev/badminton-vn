const THERE = "M 120 470 C 380 40, 800 40, 1080 470";
const BACK = "M 1080 470 C 860 130, 340 130, 120 470";

/** Quả cầu, đầu cầu hướng về bên phải (chiều bay). */
function Shuttle() {
  return (
    <>
      <path d="M-34 -15 L8 -6 L8 6 L-34 15 L-29 7 L-34 0 L-29 -7 Z" fill="#fff" />
      <path d="M-30 -8 L8 -2 M-30 8 L8 2 M-14 -11 L-14 11" stroke="#0f6b45" strokeWidth="1.5" />
      <path d="M8 -7 L12 -7 A7 7 0 0 1 12 7 L8 7 Z" fill="#f5c518" />
    </>
  );
}

/** Nền hero: sân cầu phối cảnh và hai quả cầu bay qua lại trên lưới. */
export function Rally() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <g fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="3">
        <path d="M60 590 L300 400 H900 L1140 590 Z" />
        <path d="M135 590 L345 400 M1065 590 L855 400 M600 590 V400 M210 471 H990" />
      </g>
      <g stroke="#f5c518" strokeOpacity=".35" fill="none" strokeWidth="2" strokeDasharray="3 14">
        <path d={THERE} />
        <path d={BACK} />
      </g>
      <g className="rally-shuttle" style={{ offsetPath: `path("${THERE}")` }}>
        <Shuttle />
      </g>
      <g className="rally-shuttle rally-return" style={{ offsetPath: `path("${BACK}")` }}>
        <Shuttle />
      </g>
    </svg>
  );
}
