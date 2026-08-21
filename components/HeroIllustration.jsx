/* Flat vector illustration — a washer spraying down a car.
   Same style family as the reference: white fills, dark outlines,
   blue accents, sparkles and swoosh lines. Pure SVG, no images. */

const INK = "#101A38";
const BLUE = "#3B62C4";

function Sparkle({ x, y, s = 1, o = 1 }) {
  return (
    <path
      d="M0 -13 L3.6 -3.6 L13 0 L3.6 3.6 L0 13 L-3.6 3.6 L-13 0 L-3.6 -3.6 Z"
      fill="#fff"
      opacity={o}
      transform={`translate(${x} ${y}) scale(${s})`}
    />
  );
}

export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 680 560"
      role="img"
      aria-label="Illustration of a washer spraying foam onto a car"
      className="w-full max-w-[620px]"
    >
      {/* ---------- ambience: swooshes + sparkles ---------- */}
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M70 150 Q95 75 175 58" />
        <path d="M560 70 Q625 95 638 170" />
        <path d="M48 372 Q30 440 84 484" />
        <path d="M632 330 Q660 390 618 442" />
      </g>
      <Sparkle x={120} y={210} s={1.15} />
      <Sparkle x={610} y={230} s={0.85} o={0.9} />
      <Sparkle x={545} y={112} s={0.65} o={0.8} />
      <Sparkle x={90} y={310} s={0.6} o={0.8} />
      <Sparkle x={356} y={70} s={0.8} o={0.9} />

      {/* ---------- ground line ---------- */}
      <path d="M46 502 L648 476" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />

      {/* ---------- car ---------- */}
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* cabin */}
        <path
          d="M188 352 C200 288 240 252 306 252 L384 252 C450 252 488 288 500 352 Z"
          fill="#fff"
          stroke={INK}
          strokeWidth="7"
        />
        {/* windows */}
        <path
          d="M220 344 C232 300 262 274 306 272 L332 272 L332 344 Z"
          fill={BLUE}
          stroke={INK}
          strokeWidth="6"
        />
        <path
          d="M356 344 L356 272 L384 272 C428 274 458 300 468 344 Z"
          fill={BLUE}
          stroke={INK}
          strokeWidth="6"
        />
        {/* body */}
        <path
          d="M112 452 C112 408 122 380 158 372 L188 352 L500 352 L534 372 C566 380 578 408 578 448 C578 462 570 470 556 470 L134 470 C120 470 112 464 112 452 Z"
          fill="#fff"
          stroke={INK}
          strokeWidth="7"
        />
        {/* body accent line */}
        <path d="M126 408 L566 408" stroke={INK} strokeWidth="5" opacity="0.9" />
        {/* headlight + taillight */}
        <rect x="126" y="386" width="30" height="14" rx="7" fill={BLUE} stroke={INK} strokeWidth="4.5" />
        <rect x="534" y="386" width="28" height="14" rx="7" fill={BLUE} stroke={INK} strokeWidth="4.5" />
        {/* door seam + handle */}
        <path d="M344 356 L344 466" stroke={INK} strokeWidth="5" />
        <rect x="356" y="376" width="34" height="10" rx="5" fill={BLUE} stroke={INK} strokeWidth="4" />
        {/* wheels */}
        <g>
          <circle cx="216" cy="470" r="44" fill={INK} stroke={INK} strokeWidth="6" />
          <circle cx="216" cy="470" r="18" fill="#fff" stroke={INK} strokeWidth="5" />
          <circle cx="474" cy="470" r="44" fill={INK} stroke={INK} strokeWidth="6" />
          <circle cx="474" cy="470" r="18" fill="#fff" stroke={INK} strokeWidth="5" />
        </g>
      </g>

      {/* ---------- foam on the roof & hood ---------- */}
      <g fill="#fff" stroke={INK} strokeWidth="4.5">
        <circle cx="268" cy="248" r="17" />
        <circle cx="300" cy="238" r="13" />
        <circle cx="330" cy="246" r="16" />
        <circle cx="362" cy="236" r="11" />
        <circle cx="390" cy="246" r="14" />
        <circle cx="160" cy="356" r="12" />
        <circle cx="138" cy="368" r="9" />
      </g>

      {/* ---------- spray droplets ---------- */}
      <g fill="#fff" opacity="0.95">
        <circle cx="508" cy="216" r="5" />
        <circle cx="486" cy="238" r="4" />
        <circle cx="472" cy="210" r="3.5" />
        <circle cx="452" cy="228" r="4.5" />
        <circle cx="500" cy="188" r="3.5" />
      </g>
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.9">
        <path d="M540 208 L494 224" />
        <path d="M544 224 L502 248" />
        <path d="M548 192 L510 196" />
      </g>

      {/* ---------- washer ---------- */}
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* legs */}
        <path d="M586 384 L582 496" stroke={INK} strokeWidth="24" />
        <path d="M622 384 L630 494" stroke={INK} strokeWidth="24" />
        {/* shoes */}
        <path d="M566 498 q16 -10 32 0 l0 8 l-32 0 Z" fill="#fff" stroke={INK} strokeWidth="5" />
        <path d="M614 496 q16 -10 32 0 l0 8 l-32 0 Z" fill="#fff" stroke={INK} strokeWidth="5" />
        {/* torso — blue tee */}
        <path
          d="M566 300 C566 276 584 262 604 262 C624 262 642 276 642 300 L646 380 C646 392 638 398 626 398 L582 398 C570 398 562 392 562 380 Z"
          fill={BLUE}
          stroke={INK}
          strokeWidth="7"
        />
        {/* left arm holding the sprayer, outline pass then fill pass */}
        <path d="M572 314 Q532 306 552 258 Q518 244 545 232" stroke={INK} strokeWidth="21" fill="none" />
        <path d="M572 314 Q532 306 552 258 Q518 244 545 232" stroke="#fff" strokeWidth="12" fill="none" />
        {/* right arm on hip */}
        <path d="M638 316 Q664 330 650 360" stroke={INK} strokeWidth="21" fill="none" />
        <path d="M638 316 Q664 330 650 360" stroke="#fff" strokeWidth="12" fill="none" />
        {/* sprayer */}
        <g transform="rotate(-18 548 216)">
          <rect x="522" y="204" width="52" height="20" rx="8" fill={INK} />
          <rect x="566" y="206" width="14" height="16" rx="4" fill="#fff" stroke={INK} strokeWidth="4" />
          <rect x="534" y="220" width="14" height="22" rx="6" fill={INK} />
        </g>
        {/* head */}
        <circle cx="604" cy="216" r="34" fill="#fff" stroke={INK} strokeWidth="7" />
        {/* hair — spiky flat style */}
        <path
          d="M572 206 C570 178 588 166 604 166 C626 166 640 180 638 200 C630 190 620 186 612 190 C606 182 594 182 588 190 C582 194 576 200 572 206 Z"
          fill={INK}
        />
        {/* face */}
        <circle cx="594" cy="216" r="3.4" fill={INK} />
        <circle cx="618" cy="216" r="3.4" fill={INK} />
        <path d="M598 232 Q607 240 618 231" stroke={INK} strokeWidth="5" fill="none" />
      </g>
    </svg>
  );
}
