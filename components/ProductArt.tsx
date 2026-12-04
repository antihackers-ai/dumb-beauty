import type { Shape } from "@/lib/products";

type Props = { shape: Shape; color: string; brand?: string };

function Defs({ id, color }: { id: string; color: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-cap`} x1="0" x2="1">
        <stop offset="0" stopColor="#2a2a2a" />
        <stop offset="0.35" stopColor="#4a4a4a" />
        <stop offset="0.6" stopColor="#151515" />
        <stop offset="1" stopColor="#0a0a0a" />
      </linearGradient>
      <linearGradient id={`${id}-body`} x1="0" x2="1">
        <stop offset="0" stopColor="#e4e4e4" />
        <stop offset="0.3" stopColor="#ffffff" />
        <stop offset="0.75" stopColor="#f2f2f2" />
        <stop offset="1" stopColor="#d6d6d6" />
      </linearGradient>
      <linearGradient id={`${id}-fill`} x1="0" x2="1">
        <stop offset="0" stopColor={color} stopOpacity="0.85" />
        <stop offset="0.35" stopColor={color} stopOpacity="1" />
        <stop offset="1" stopColor={color} stopOpacity="0.7" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" x2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.25" />
        <stop offset="0.25" stopColor="#ffffff" stopOpacity="0.7" />
        <stop offset="0.4" stopColor="#ffffff" stopOpacity="0.1" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <radialGradient id={`${id}-shadow`}>
        <stop offset="0" stopColor="#000" stopOpacity="0.18" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

export default function ProductArt({ shape, color, brand = "DUMB" }: Props) {
  const id = `art-${shape}-${color.replace("#", "")}`;
  const label = brand.split(" ")[0];
  const labelProps = {
    fontFamily: "Helvetica Neue, Arial, sans-serif",
    fontWeight: 700,
    fontSize: 9,
    letterSpacing: 2.5,
    textAnchor: "middle" as const,
  };

  return (
    <svg viewBox="0 0 200 240" className="product-art" role="img" aria-label={`${shape} product`}>
      <Defs id={id} color={color} />
      <ellipse cx="100" cy="222" rx="54" ry="7" fill={`url(#${id}-shadow)`} />

      {shape === "gloss" && (
        <g>
          <rect x="84" y="96" width="32" height="124" rx="5" fill={`url(#${id}-fill)`} />
          <rect x="84" y="96" width="32" height="124" rx="5" fill={`url(#${id}-glass)`} />
          <rect x="86" y="24" width="28" height="76" rx="3" fill={`url(#${id}-cap)`} />
          <text {...labelProps} fill="#fff" transform="translate(103 160) rotate(-90)">
            {label}
          </text>
        </g>
      )}

      {shape === "dropper" && (
        <g>
          <path d="M92 20 q8 -8 16 0 v26 h-16 z" fill={`url(#${id}-cap)`} />
          <rect x="84" y="44" width="32" height="30" rx="3" fill={`url(#${id}-cap)`} />
          <rect x="66" y="72" width="68" height="148" rx="6" fill={color} opacity="0.88" />
          <rect x="66" y="72" width="68" height="148" rx="6" fill={`url(#${id}-glass)`} />
          <rect x="76" y="126" width="48" height="56" fill="#fff" opacity="0.92" />
          <text {...labelProps} x="100" y="150" fill="#111">
            {label}
          </text>
          <text {...labelProps} x="100" y="166" fontSize={6} letterSpacing={1.2} fontWeight={400} fill="#555">
            1 FL OZ
          </text>
        </g>
      )}

      {shape === "stick" && (
        <g>
          <path d="M86 70 l28 -24 v58 h-28 z" fill={`url(#${id}-fill)`} />
          <rect x="82" y="100" width="36" height="16" fill="#c9c9c9" />
          <rect x="78" y="112" width="44" height="108" rx="3" fill={`url(#${id}-cap)`} />
          <text {...labelProps} fill="#fff" transform="translate(103 168) rotate(-90)">
            {label}
          </text>
        </g>
      )}

      {shape === "jar" && (
        <g>
          <rect x="46" y="104" width="108" height="36" rx="4" fill={`url(#${id}-cap)`} />
          <rect x="50" y="138" width="100" height="82" rx="8" fill={`url(#${id}-body)`} />
          <rect x="50" y="138" width="100" height="14" fill={color} opacity="0.55" />
          <text {...labelProps} x="100" y="186" fill="#111">
            {label}
          </text>
        </g>
      )}

      {shape === "compact" && (
        <g>
          <rect x="38" y="150" width="124" height="22" rx="11" fill={`url(#${id}-cap)`} />
          <ellipse cx="100" cy="150" rx="62" ry="20" fill="#1c1c1c" />
          <ellipse cx="100" cy="150" rx="52" ry="15" fill={color} />
          <ellipse cx="86" cy="146" rx="22" ry="5" fill="#fff" opacity="0.18" />
          <rect x="38" y="60" width="124" height="80" rx="40" fill={`url(#${id}-cap)`} transform="rotate(-8 100 100)" />
          <text {...labelProps} x="100" y="104" fill="#fff" transform="rotate(-8 100 100)">
            {label}
          </text>
        </g>
      )}

      {shape === "mist" && (
        <g>
          <rect x="88" y="22" width="24" height="20" rx="3" fill={`url(#${id}-cap)`} />
          <rect x="82" y="40" width="36" height="24" rx="2" fill={`url(#${id}-cap)`} />
          <rect x="68" y="62" width="64" height="158" rx="10" fill={color} opacity="0.6" />
          <rect x="68" y="62" width="64" height="158" rx="10" fill={`url(#${id}-glass)`} />
          <text {...labelProps} x="100" y="140" fill="#111">
            {label}
          </text>
          <text {...labelProps} x="100" y="154" fontSize={6} letterSpacing={1.2} fontWeight={400} fill="#333">
            SETTING SPRAY
          </text>
        </g>
      )}

      {shape === "squeeze" && (
        <g>
          <rect x="72" y="22" width="56" height="8" fill="#d4d4d4" />
          <path d="M72 30 h56 l-10 150 h-36 z" fill={`url(#${id}-body)`} />
          <path d="M80 60 h40 l-2 26 h-36 z" fill={color} opacity="0.85" />
          <text {...labelProps} x="100" y="120" fill="#111">
            {label}
          </text>
          <rect x="80" y="178" width="40" height="42" rx="4" fill={color} />
          <rect x="80" y="178" width="40" height="42" rx="4" fill={`url(#${id}-glass)`} />
        </g>
      )}
    </svg>
  );
}
