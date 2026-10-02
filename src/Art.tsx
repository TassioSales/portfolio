import type { Project } from "./projects";

/**
 * A small drawing for each project, in the colours of its interface: not a
 * screenshot, but the idea of what the project does.
 */
export function Art({ project: p }: { project: Project }) {
  const { ink, accent, soft, bg } = p.palette;
  const common = { viewBox: "0 0 320 150", className: "block h-full w-full", role: "img" as const, "aria-label": `Ilustração de ${p.name}` };
  switch (p.slug) {
    case "simulacra": // three nodes exchanging messages over time, one crashing
      return (
        <svg {...common}>
          {[35, 75, 115].map((y, i) => (
            <g key={y}>
              <line x1="20" x2="300" y1={y} y2={y} stroke={ink} strokeOpacity=".25" strokeWidth="2" />
              <text x="8" y={y + 4} fontSize="10" fill={ink} fontFamily="monospace" opacity=".7">
                {i + 1}
              </text>
            </g>
          ))}
          {[[40, 35, 80, 75], [90, 75, 130, 115], [120, 35, 170, 115], [185, 115, 220, 35], [235, 75, 270, 35]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth="2" />
          ))}
          <line x1="150" x2="205" y1="75" y2="75" stroke="#ff5d73" strokeWidth="6" />
          <text x="152" y="66" fontSize="9" fill="#ff5d73" fontFamily="monospace">
            queda
          </text>
          {[[80, 75], [130, 115], [170, 115], [220, 35], [270, 35]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill={accent} />
          ))}
        </svg>
      );
    case "razao": // a T account: debits on one side, credits on the other, equal totals
      return (
        <svg {...common}>
          <line x1="160" x2="160" y1="24" y2="130" stroke={ink} strokeWidth="2" />
          <line x1="40" x2="280" y1="42" y2="42" stroke={ink} strokeWidth="2" />
          <text x="100" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink}>
            DÉBITO
          </text>
          <text x="220" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink}>
            CRÉDITO
          </text>
          {[60, 78, 96].map((y, i) => (
            <g key={y} fontFamily="monospace" fontSize="11" fill={ink}>
              <text x="150" y={y} textAnchor="end">
                {["120,00", "45,50", "310,00"][i]}
              </text>
              <text x="270" y={y} textAnchor="end">
                {["300,00", "175,50", ""][i]}
              </text>
            </g>
          ))}
          <rect x="40" y="106" width="240" height="22" fill={accent} />
          <text x="150" y="121" textAnchor="end" fontFamily="monospace" fontSize="11" fontWeight="700" fill={bg}>
            475,50
          </text>
          <text x="270" y="121" textAnchor="end" fontFamily="monospace" fontSize="11" fontWeight="700" fill={bg}>
            475,50
          </text>
        </svg>
      );
    case "mesa": // columns of sticky notes
      return (
        <svg {...common}>
          {[0, 1, 2].map((c) => (
            <g key={c} transform={`translate(${28 + c * 94} 18)`}>
              <rect width="78" height="116" rx="6" fill="none" stroke={ink} strokeWidth="2" />
              {Array.from({ length: [3, 2, 1][c]! }).map((_, i) => (
                <g key={i} transform={`translate(8 ${10 + i * 34}) rotate(${[-2, 1.5, -1][i]})`}>
                  <rect width="62" height="26" rx="3" fill={["#ffe08a", "#ffc4c9", "#bfe3ff", "#d2ef9f"][(c + i) % 4]} stroke={ink} strokeWidth="1.5" />
                  <line x1="6" x2="42" y1="10" y2="10" stroke={ink} strokeWidth="2" />
                  <line x1="6" x2="30" y1="17" y2="17" stroke={ink} strokeWidth="2" opacity=".5" />
                </g>
              ))}
            </g>
          ))}
        </svg>
      );
    case "plano": // a query plan tree, the hot node highlighted
      return (
        <svg {...common}>
          {[[160, 28, 90, 70], [160, 28, 230, 70], [90, 70, 50, 116], [90, 70, 130, 116]].map(([x1, y1, x2, y2], i) => (
            <path key={i} d={`M${x1} ${y1! + 12} C${x1} ${y1! + 30},${x2} ${y2! - 30},${x2} ${y2! - 12}`} fill="none" stroke={accent} strokeWidth="2" opacity=".7" />
          ))}
          {[[160, 28, "Sort", 0], [90, 70, "Hash Join", 0], [230, 70, "Seq Scan", 1], [50, 116, "Index", 0], [130, 116, "Hash", 0]].map(([x, y, label, hot]) => (
            <g key={label as string} transform={`translate(${(x as number) - 34} ${(y as number) - 12})`}>
              <rect width="68" height="24" rx="5" fill={hot ? "#ff7a59" : soft} stroke={hot ? "#ff7a59" : accent} strokeWidth="1.5" />
              <text x="34" y="16" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill={hot ? "#1b0d06" : ink}>
                {label}
              </text>
            </g>
          ))}
        </svg>
      );
    case "trilha": // a trace waterfall
      return (
        <svg {...common}>
          {[[20, 280, 0], [36, 120, 0], [48, 40, 0], [92, 40, 1], [136, 18, 1], [160, 132, 0], [176, 60, 0], [240, 50, 0]].map(([x, w, bad], i) => (
            <rect key={i} x={x} y={16 + i * 15.5} width={w} height="10" rx="2" fill={bad ? "#ff7a59" : accent} opacity={i === 0 ? 1 : 0.85} />
          ))}
          <text x="96" y="76" fontSize="9" fontFamily="monospace" fill="#ff7a59">
            N+1
          </text>
        </svg>
      );
    case "cifra": // readable on one side, ciphertext on the other
      return (
        <svg {...common}>
          <rect x="22" y="26" width="118" height="98" rx="10" fill="#fffefb" stroke={ink} strokeWidth="2" />
          {[46, 62, 78, 94].map((y, i) => (
            <line key={y} x1="36" x2={[120, 100, 112, 84][i]} y1={y} y2={y} stroke={ink} strokeWidth="3" strokeLinecap="round" opacity={i === 0 ? 1 : 0.55} />
          ))}
          <g transform="translate(160 75)">
            <circle r="15" fill={accent} stroke={ink} strokeWidth="2" />
            <rect x="-6" y="-2" width="12" height="9" rx="2" fill="#fff" />
            <path d="M-4 -2v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#fff" strokeWidth="2" />
          </g>
          <rect x="180" y="26" width="118" height="98" rx="10" fill={ink} />
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 8 }).map((_, c) => <rect key={`${r}-${c}`} x={192 + c * 12} y={40 + r * 15} width="8" height="8" fill={(r * 7 + c * 5) % 3 === 0 ? soft : accent} opacity={(r + c) % 4 === 0 ? 0.35 : 0.9} />),
          )}
        </svg>
      );
    case "pauta": // a page with formatted text, a comment highlight and two carets
      return (
        <svg {...common}>
          <rect x="60" y="14" width="200" height="124" fill="#fffdf8" stroke={ink} strokeWidth="2" />
          <line x1="78" x2="170" y1="36" y2="36" stroke={ink} strokeWidth="6" />
          <rect x="120" y="52" width="74" height="12" fill={soft} />
          {[58, 76, 94, 112].map((y, i) => (
            <line key={y} x1="78" x2={[236, 220, 240, 150][i]} y1={y} y2={y} stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".7" />
          ))}
          <line x1="198" x2="198" y1="50" y2="66" stroke={accent} strokeWidth="2.5" />
          <rect x="198" y="42" width="26" height="9" fill={accent} />
          <line x1="152" x2="152" y1="104" y2="120" stroke="#2450b8" strokeWidth="2.5" />
          <rect x="152" y="96" width="26" height="9" fill="#2450b8" />
        </svg>
      );
    case "fila": // jobs on a conveyor, one being retried
      return (
        <svg {...common}>
          <rect x="0" y="100" width="320" height="10" fill={ink} />
          <rect x="0" y="110" width="320" height="8" fill={soft} />
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d={`M${i * 22 - 6} 118l8 -8h8l-8 8z`} fill={ink} />
          ))}
          {[[30, 0], [84, 0], [138, 1], [192, 0], [246, 2]].map(([x, kind], i) => (
            <g key={i}>
              <rect x={x} y="66" width="34" height="34" fill={kind === 1 ? accent : kind === 2 ? "#1f9d55" : "#fbfaf7"} stroke={ink} strokeWidth="2" />
              {kind === 2 && <path d={`M${(x as number) + 9} 84l6 6 11-13`} fill="none" stroke="#fff" strokeWidth="3" />}
            </g>
          ))}
          <path d="M155 60 C155 26, 95 26, 101 58" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M95 50l6 9 8-7" fill="none" stroke={accent} strokeWidth="2.5" />
        </svg>
      );
    case "busca": // a search box and ranked results with matched words marked
      return (
        <svg {...common}>
          <rect x="30" y="16" width="260" height="30" rx="10" fill="#fff" stroke={ink} strokeWidth="2" />
          <circle cx="50" cy="31" r="6" fill="none" stroke={accent} strokeWidth="2.5" />
          <line x1="54.5" x2="59" y1="35.5" y2="40" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="70" x2="150" y1="31" y2="31" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          {[62, 90, 118].map((y, i) => (
            <g key={y}>
              <rect x={[60, 96, 70][i]} y={y - 7} width={[44, 36, 30][i]} height="13" fill={soft} />
              <line x1="30" x2={[210, 190, 170][i]} y1={y} y2={y} stroke={ink} strokeWidth="3" strokeLinecap="round" opacity=".75" />
              <rect x="240" y={y - 4} width="50" height="7" rx="3.5" fill={ink} opacity=".12" />
              <rect x="240" y={y - 4} width={[50, 34, 20][i]} height="7" rx="3.5" fill={accent} />
            </g>
          ))}
        </svg>
      );
    default: // lume: levels of files, hot on top, cold below
      return (
        <svg {...common}>
          <rect x="30" y="14" width="150" height="16" rx="4" fill={soft} />
          <rect x="30" y="14" width="260" height="16" rx="4" fill="none" stroke={ink} strokeOpacity=".3" />
          {[
            [44, "#ff9a2e", [40, 40, 40]],
            [70, "#ff6b3d", [56, 56, 56, 56]],
            [96, "#e0457b", [34, 34, 34, 34, 34, 34, 34]],
            [122, "#9b5de5", [26, 26, 26, 26, 26, 26, 26, 26, 26]],
          ].map(([y, color, widths]) => {
            let x = 30;
            return (widths as number[]).map((w, i) => {
              const el = <rect key={`${y}-${i}`} x={x} y={y as number} width={w - 4} height="16" rx="3" fill={color as string} />;
              x += w;
              return el;
            });
          })}
        </svg>
      );
  }
}
