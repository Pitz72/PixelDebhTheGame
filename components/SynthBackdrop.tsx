import React from 'react';

interface SynthBackdropProps {
  /** Lets the grid stand still (the menu: a moving floor behind a list you read is only a distraction). */
  still?: boolean;
  /** How much darker than on the "press a key" screen, 0 to 1 (the menu: the items must stand out). */
  dim?: number;
}

/**
 * The landscape of the "press a key" screen: an orange and purple glow, a neon mountain range and a floor grid in
 * perspective. The menu uses it too, darker and still, so going from one screen to the other is no longer a jump back
 * to a plain gradient (graphics review of 4 Dec 2026, B2).
 */
const SynthBackdrop: React.FC<SynthBackdropProps> = ({ still = false, dim = 0 }) => (
  <>
    <style>{`
      .synth-backdrop-grid {
        position: absolute;
        bottom: -30%;
        left: -50%;
        width: 200%;
        height: 95%;
        background:
          linear-gradient(transparent 0%, rgba(0, 229, 255, 0.45) 2%, transparent 3%),
          linear-gradient(90deg, transparent 0%, rgba(255, 0, 128, 0.45) 2%, transparent 3%);
        background-size: 48px 48px;
        transform: perspective(340px) rotateX(62deg);
        box-shadow: 0 -60px 120px rgba(124, 77, 255, 0.35) inset;
        z-index: 0;
        pointer-events: none;
      }
      .synth-backdrop-grid.moving { animation: synthBackdropScroll 1.8s linear infinite; }
      @keyframes synthBackdropScroll {
        0% { background-position: 0 0; }
        100% { background-position: 0 48px; }
      }
    `}</style>
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1920 1080" preserveAspectRatio="none">
      <defs>
        <radialGradient id="synth-backdrop-nebula" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#ff6d00" stopOpacity="0.32" />
          <stop offset="45%" stopColor="#ff0055" stopOpacity="0.22" />
          <stop offset="75%" stopColor="#651fff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#050114" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#synth-backdrop-nebula)" />
      <polygon
        points="0,720 0,610 180,470 360,620 580,420 810,600 960,440 1160,610 1390,430 1620,590 1790,480 1920,600 1920,720"
        fill="#120529"
        stroke="#00e5ff"
        strokeWidth="2.5"
        strokeOpacity="0.5"
      />
    </svg>
    <div className={`synth-backdrop-grid${still ? '' : ' moving'}`} />
    {dim > 0 && <div className="absolute inset-0 pointer-events-none z-0 bg-[#050114]" style={{ opacity: dim }} />}
  </>
);

export default SynthBackdrop;
