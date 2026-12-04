import type { Shape } from "@/lib/products";

type Props = { shape: Shape; color: string; backdrop: string; label?: string };

export default function ProductArt({ shape, color, backdrop, label = "dumb" }: Props) {
  return (
    <div className="product-art" style={{ background: backdrop }}>
      <svg viewBox="0 0 200 240" role="img" aria-label={`${shape} product`}>
        <ellipse cx="100" cy="222" rx="58" ry="8" fill="rgba(43,32,36,0.10)" />
        {shape === "dropper" && (
          <g>
            <rect x="88" y="28" width="24" height="34" rx="11" fill="#2b2024" />
            <rect x="92" y="60" width="16" height="16" fill="#3a2d32" />
            <rect x="62" y="74" width="76" height="146" rx="16" fill="#fffaf6" opacity="0.92" />
            <rect x="66" y="128" width="68" height="88" rx="12" fill={color} opacity="0.85" />
            <text x="100" y="110" textAnchor="middle" className="art-label">{label}</text>
          </g>
        )}
        {shape === "tube" && (
          <g>
            <path d="M74 40 h52 l-6 130 h-40 z" fill="#fffaf6" />
            <path d="M80 70 h40 l-4 96 h-32 z" fill={color} opacity="0.9" />
            <rect x="76" y="168" width="48" height="52" rx="6" fill="#2b2024" />
            <text x="100" y="60" textAnchor="middle" className="art-label">{label}</text>
          </g>
        )}
        {shape === "stick" && (
          <g>
            <path d="M82 60 q18 -34 36 0 v40 h-36 z" fill={color} />
            <rect x="76" y="98" width="48" height="26" rx="4" fill="#d9c7bd" />
            <rect x="72" y="122" width="56" height="98" rx="10" fill="#fffaf6" />
            <text x="100" y="176" textAnchor="middle" className="art-label">{label}</text>
          </g>
        )}
        {shape === "jar" && (
          <g>
            <rect x="48" y="102" width="104" height="34" rx="12" fill="#2b2024" />
            <rect x="52" y="134" width="96" height="86" rx="18" fill="#fffaf6" />
            <rect x="58" y="140" width="84" height="20" rx="8" fill={color} opacity="0.8" />
            <text x="100" y="194" textAnchor="middle" className="art-label">{label}</text>
          </g>
        )}
        {shape === "compact" && (
          <g>
            <ellipse cx="100" cy="196" rx="66" ry="22" fill="#2b2024" />
            <ellipse cx="100" cy="188" rx="66" ry="22" fill="#fffaf6" />
            <ellipse cx="78" cy="186" rx="24" ry="10" fill={color} />
            <ellipse cx="124" cy="186" rx="24" ry="10" fill={color} opacity="0.55" />
            <ellipse cx="100" cy="96" rx="66" ry="70" fill="#fffaf6" opacity="0.9" />
            <text x="100" y="102" textAnchor="middle" className="art-label">{label}</text>
          </g>
        )}
        {shape === "mist" && (
          <g>
            <rect x="90" y="22" width="20" height="16" rx="3" fill="#2b2024" />
            <rect x="84" y="36" width="32" height="26" rx="6" fill="#3a2d32" />
            <rect x="66" y="60" width="68" height="160" rx="30" fill="#fffaf6" opacity="0.92" />
            <rect x="70" y="120" width="60" height="96" rx="26" fill={color} opacity="0.75" />
            <text x="100" y="100" textAnchor="middle" className="art-label">{label}</text>
          </g>
        )}
      </svg>
    </div>
  );
}
