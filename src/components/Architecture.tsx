"use client";
import { useState } from "react";
import { Check, Terminal, Workflow } from "lucide-react";
import { pipeline } from "@/data/portfolio";
function Diagram() {
  // Isometric plates share a projection so the rails and vertical pins line up.
  const levels = [
    { y: 123, fill: "url(#tileLow)" },
    { y: 93, fill: "url(#tileMid)" },
    { y: 63, fill: "url(#tileTop)" },
  ];
  return (
    <svg
      className="diagram"
      viewBox="0 0 480 246"
      role="img"
      aria-label="Exploded architecture diagram connecting web, bot, and AI layers"
    >
      <defs>
        <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" fill="#498b78" opacity=".55" />
        </pattern>
        <linearGradient
          id="tileTop"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#16493d" />
          <stop offset="1" stopColor="#0c2926" />
        </linearGradient>
        <linearGradient id="tileMid">
          <stop stopColor="#12523f" />
          <stop offset="1" stopColor="#082a25" />
        </linearGradient>
        <linearGradient id="tileLow">
          <stop stopColor="#134637" />
          <stop offset="1" stopColor="#09261f" />
        </linearGradient>
        <radialGradient id="halo">
          <stop stopColor="#187958" stopOpacity=".5" />
          <stop offset="1" stopColor="#123d34" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="246" fill="url(#dots)" />
      <ellipse cx="235" cy="136" rx="170" ry="110" fill="url(#halo)" />
      <g fill="none" stroke="#2c6c54" strokeWidth="1.2">
        <path d="m185 147-54 26H71l-21 11H19m160-31-26 13H83l-29 14H37m238-23 39 20h65l19 10h24m-157-25 43 22h47l20 10h44M140 100l-33-16H61l-23-12H16m292 13 39-20h47l30-15h28" />
      </g>
      <g stroke="#49c196" strokeDasharray="2 4" opacity=".8">
        <path d="M141 100v70m198-70v70M240 45v45m0 66v47" />
      </g>
      {levels.map(({ y, fill }, i) => (
        <g key={y} transform={`translate(240 ${y})`}>
          <path
            d="m-96 40 96 46 96-46v7l-96 46-96-46z"
            fill="#09241e"
            stroke="#479b7e"
          />
          <path
            d="m0-6 96 46-96 46-96-46z"
            fill={fill}
            stroke={i === 2 ? "#80f4c3" : "#459578"}
            strokeWidth="1.5"
          />
          <path
            d="m0 2 79 38-79 38-79-38z"
            fill="none"
            stroke="#419476"
            strokeDasharray="2 3"
          />
          {i === 2 && (
            <g
              transform="matrix(1 .47 -.98 .49 2 10)"
              stroke="#91ffd3"
              fill="none"
              strokeWidth="4"
            >
              <rect x="3" y="3" width="53" height="53" rx="7" />
              <path d="m23 20-8 9 8 8m13-17 8 9-8 8" />
            </g>
          )}
        </g>
      ))}
      <g stroke="#69b99a" fill="none" strokeWidth="1">
        <path d="M299 85l35-19h34M323 137l29 14h32M171 171l-27 16H99" />
      </g>
      <g fill="#bdebd6" fontFamily="monospace" fontSize="12">
        <text x="374" y="70">
          WEB
        </text>
        <text x="390" y="155">
          BOT
        </text>
        <text x="77" y="191">
          AI
        </text>
      </g>
    </svg>
  );
}
export function Architecture() {
  const [log, setLog] = useState(false);
  return (
    <div className="architecture">
      <div className="floatTag">
        <i />
        4+ production systems <span>· Web, bots &amp; edge</span>
      </div>
      <div className="machine">
        <div className="machineBar">
          <span className="lights">
            <b />
            <b />
            <b />
          </span>
          <span>hs / architecture</span>
          <Workflow size={15} />
        </div>
        <div className="machineView">
          {log ? (
            <div className="logs">
              <strong>$ deploy --prod</strong>
              {pipeline.map(([a, b]) => (
                <p key={a}>
                  <Check size={14} />
                  {a} → {b}
                </p>
              ))}
              <p className="endLog">
                Production systems live in Addis Ababa &amp; globally.
              </p>
            </div>
          ) : (
            <Diagram />
          )}
        </div>
        <div className="machineFoot">
          <span>
            <Terminal size={16} /> $ deploy --prod
          </span>
          <button onClick={() => setLog(!log)} aria-pressed={log}>
            {log ? "View topology" : "View log"}{" "}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      <div className="machineCaption">
        <span>01 / SHIPPED ARCHITECTURE</span>
        <span>BUILD → DEPLOY → SCALE</span>
      </div>
    </div>
  );
}
