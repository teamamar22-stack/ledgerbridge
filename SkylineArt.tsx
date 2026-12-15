/* Placeholder illustration. Replace with a licensed photograph (public/hero.jpg) via next/image. */
export default function SkylineArt() {
  return (
    <div className="hero-art" role="img" aria-label="Placeholder illustration of the Singapore skyline at sunset with Marina Bay Sands">
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a3a68" /><stop offset=".45" stopColor="#8a6f8f" />
            <stop offset=".72" stopColor="#e0a46b" /><stop offset="1" stopColor="#f3cf94" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#sky)" />
        <circle cx="560" cy="400" r="46" fill="#fbe3b0" opacity=".85" />
        <rect y="470" width="800" height="130" fill="#1b2849" />
        <g fill="#141f3b">
          <rect x="40" y="380" width="46" height="100" /><rect x="96" y="340" width="38" height="140" /><rect x="144" y="400" width="52" height="80" />
          <rect x="230" y="360" width="40" height="120" /><rect x="280" y="410" width="50" height="70" />
          <polygon points="400,480 400,330 452,330 452,480" /><polygon points="470,480 470,330 522,330 522,480" /><polygon points="540,480 540,330 592,330 592,480" />
          <path d="M372 322 H620 L640 306 H352 Z" />
          <rect x="640" y="380" width="44" height="100" /><rect x="694" y="350" width="40" height="130" /><rect x="744" y="400" width="60" height="80" />
        </g>
        <path d="M0 500 Q200 490 400 500 T800 500 V600 H0Z" fill="#26365f" opacity=".7" />
      </svg>
    </div>
  );
}
