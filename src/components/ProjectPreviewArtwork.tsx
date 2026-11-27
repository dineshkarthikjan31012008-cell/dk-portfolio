import type { ProjectItem } from '../data/projects';

interface ProjectPreviewArtworkProps {
  theme: ProjectItem['visualTheme'];
  title: string;
}

export function ProjectPreviewArtwork({ theme, title }: ProjectPreviewArtworkProps) {
  if (theme === 'python') {
    return (
      <svg
        viewBox="0 0 640 380"
        role="img"
        aria-label={`Data visualization schematic for ${title}`}
        className="h-full w-full bg-[#050914] object-cover"
      >
        <defs>
          <linearGradient id="py-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="py-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>
        <rect width="640" height="380" fill="#050914" />
        {/* Subtle grid */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={80 * i}
            y1="0"
            x2={80 * i}
            y2="380"
            stroke="#1e293b"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={76 * i}
            x2="640"
            y2={76 * i}
            stroke="#1e293b"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        ))}

        {/* Left Panel: Seaborn Bar & Line Chart */}
        <rect
          x="36"
          y="42"
          width="330"
          height="296"
          rx="14"
          fill="#091022"
          stroke="#22d3ee"
          strokeOpacity="0.28"
        />
        <text x="58" y="72" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          IPL_PLAYER_STATS.CSV // RUNS &amp; STRIKE RATE
        </text>
        {[82, 128, 165, 112, 188, 146, 174].map((h, idx) => (
          <rect
            key={idx}
            x={64 + idx * 40}
            y={292 - h}
            width="24"
            height={h}
            rx="4"
            fill="url(#py-bar)"
            fillOpacity="0.88"
          />
        ))}
        <polyline
          points="76,210 116,162 156,125 196,178 236,102 276,144 316,115"
          fill="none"
          stroke="#a855f7"
          strokeWidth="2.8"
        />
        {[
          [76, 210],
          [116, 162],
          [156, 125],
          [196, 178],
          [236, 102],
          [276, 144],
          [316, 115],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5" fill="#f8fafc" stroke="#a855f7" strokeWidth="2" />
        ))}

        {/* Right Panel: Correlation Heatmap Matrix */}
        <rect
          x="388"
          y="42"
          width="216"
          height="296"
          rx="14"
          fill="#091022"
          stroke="#3b82f6"
          strokeOpacity="0.3"
        />
        <text x="408" y="72" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          SNS.HEATMAP(CORR)
        </text>
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const intensity = row === col ? 0.92 : ((row + col) % 3 + 1) * 0.2;
            const fill = row === col ? '#22d3ee' : col > row ? '#3b82f6' : '#a855f7';
            return (
              <rect
                key={`${row}-${col}`}
                x={412 + col * 43}
                y={104 + row * 48}
                width="36"
                height="40"
                rx="6"
                fill={fill}
                fillOpacity={intensity}
              />
            );
          })
        )}
        <rect x="412" y="304" width="166" height="14" rx="7" fill="url(#py-grad)" />
      </svg>
    );
  }

  if (theme === 'c-dsa') {
    return (
      <svg
        viewBox="0 0 640 380"
        role="img"
        aria-label={`C programming and data structures schematic for ${title}`}
        className="h-full w-full bg-[#050914] object-cover"
      >
        <rect width="640" height="380" fill="#050914" />
        <rect
          x="38"
          y="36"
          width="564"
          height="308"
          rx="16"
          fill="#080e1d"
          stroke="#3b82f6"
          strokeOpacity="0.32"
        />
        <circle cx="64" cy="60" r="5" fill="#ef4444" fillOpacity="0.8" />
        <circle cx="82" cy="60" r="5" fill="#f59e0b" fillOpacity="0.8" />
        <circle cx="100" cy="60" r="5" fill="#22c55e" fillOpacity="0.8" />
        <text x="128" y="64" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          C-PROGRAMMING // LEETCODE &amp; DSA SOLUTIONS
        </text>
        <line x1="38" y1="82" x2="602" y2="82" stroke="#1e293b" />

        {/* Memory / Array Nodes */}
        {['0007', '0009', '0231', '1295', '1342'].map((code, idx) => {
          const x = 66 + idx * 104;
          return (
            <g key={code}>
              <rect
                x={x}
                y="118"
                width="86"
                height="72"
                rx="10"
                fill="#0f172a"
                stroke="#22d3ee"
                strokeOpacity={idx % 2 === 0 ? 0.55 : 0.35}
              />
              <text x={x + 14} y="146" fill="#22d3ee" fontSize="12" fontFamily="monospace">
                #{code}
              </text>
              <text x={x + 14} y="170" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
                .c / DSA
              </text>
              {idx < 4 && (
                <path
                  d={`M ${x + 86} 154 L ${x + 104} 154`}
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
              )}
            </g>
          );
        })}

        {/* Code snippet wireframe */}
        <rect x="66" y="220" width="508" height="96" rx="10" fill="#040710" stroke="#1e293b" />
        <text x="86" y="248" fill="#60a5fa" fontSize="12" fontFamily="monospace">
          bool isPalindrome(int x) {'{'} ... {'}'} // O(log10 n)
        </text>
        <text x="86" y="272" fill="#22d3ee" fontSize="12" fontFamily="monospace">
          bool isPowerOfTwo(int n) {'{'} return n &gt; 0 &amp;&amp; !(n &amp; (n - 1)); {'}'}
        </text>
        <text x="86" y="296" fill="#a855f7" fontSize="12" fontFamily="monospace">
          int numberOfSteps(int num) {'{'} ... {'}'} // Bitwise &amp; Loop Control
        </text>
      </svg>
    );
  }

  if (theme === 'football') {
    return (
      <svg
        viewBox="0 0 640 380"
        role="img"
        aria-label={`Football analytics tactical field schematic for ${title}`}
        className="h-full w-full bg-[#050914] object-cover"
      >
        <rect width="640" height="380" fill="#050914" />
        {/* Pitch wireframe */}
        <rect
          x="52"
          y="40"
          width="536"
          height="300"
          rx="14"
          fill="#07101f"
          stroke="#a855f7"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <line x1="320" y1="40" x2="320" y2="340" stroke="#3b82f6" strokeOpacity="0.3" />
        <circle cx="320" cy="190" r="54" fill="none" stroke="#3b82f6" strokeOpacity="0.3" />
        <rect x="52" y="112" width="76" height="156" fill="none" stroke="#3b82f6" strokeOpacity="0.28" />
        <rect x="512" y="112" width="76" height="156" fill="none" stroke="#3b82f6" strokeOpacity="0.28" />

        {/* Heat glow zones */}
        <circle cx="240" cy="145" r="46" fill="#22d3ee" fillOpacity="0.16" />
        <circle cx="420" cy="215" r="58" fill="#a855f7" fillOpacity="0.2" />

        {/* Trajectory curves */}
        <path
          d="M 110 245 Q 230 95, 340 165 T 520 140"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2.4"
          strokeDasharray="6 4"
        />
        {[
          [110, 245],
          [235, 140],
          [340, 165],
          [430, 210],
          [520, 140],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="6" fill="#040710" stroke="#22d3ee" strokeWidth="2.5" />
        ))}
        <text x="72" y="68" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          FOOTBALL-DATA-ANALYSIS // PANDAS • MATPLOTLIB • SEABORN
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 380"
      role="img"
      aria-label={`HUD core schematic for ${title}`}
      className="h-full w-full bg-[#050914] object-cover"
    >
      <rect width="640" height="380" fill="#050914" />
      <circle cx="320" cy="190" r="126" fill="none" stroke="#22d3ee" strokeOpacity="0.22" strokeWidth="1.5" />
      <circle
        cx="320"
        cy="190"
        r="96"
        fill="none"
        stroke="#3b82f6"
        strokeOpacity="0.42"
        strokeWidth="2"
        strokeDasharray="14 8"
      />
      <circle cx="320" cy="190" r="64" fill="none" stroke="#a855f7" strokeOpacity="0.52" strokeWidth="2" />
      <circle cx="320" cy="190" r="24" fill="#22d3ee" fillOpacity="0.18" stroke="#22d3ee" />
      <text x="275" y="195" fill="#e2e8f0" fontSize="14" fontFamily="monospace" fontWeight="bold">
        JARVIS // INIT
      </text>
      <text x="190" y="348" fill="#94a3b8" fontSize="12" fontFamily="monospace">
        PERSONAL ASSISTANT REPOSITORY // INITIALIZED
      </text>
    </svg>
  );
}
