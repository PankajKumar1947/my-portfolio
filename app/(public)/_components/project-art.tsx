import { Music2, Mic, MousePointer2, MapPin } from "lucide-react";

function Voice() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_52%,#ff632a_0%,#ff985c_43%,#ffe6cb_86%)]">
      <div className="absolute inset-0 bg-[repeating-radial-gradient(circle,#fff5_0_1px,transparent_1px_17px)]" />
      <svg
        className="absolute w-full"
        viewBox="0 0 440 150"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
      >
        {Array.from({ length: 55 }, (_, i) => {
          const h =
            3 +
            Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.29)) * 48);
          return <path key={i} d={`M${4 + i * 8} ${75 - h}v${2 * h}`} />;
        })}
      </svg>
      <div className="relative grid size-28 place-items-center rounded-full border border-white/70 bg-linear-to-b from-white to-orange-100 text-[#ea501a] shadow-[0_14px_32px_#a3320e55,inset_0_-4px_4px_#f8c099]">
        <Mic size={54} strokeWidth={1.7} />
      </div>
    </div>
  );
}

function Journey() {
  return (
    <svg
      viewBox="0 0 300 320"
      preserveAspectRatio="xMidYMid slice"
      className="absolute size-full"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#a9d5d9" />
          <stop offset=".58" stopColor="#fff1cd" />
        </linearGradient>
      </defs>
      <rect width="300" height="320" fill="url(#sky)" />
      <circle cx="185" cy="99" r="43" fill="#ff9653" />
      <path
        fill="#91b4ab"
        d="M0 135 45 99 60 109 110 61 193 154 246 94 300 151V320H0Z"
      />
      <path fill="#fff8e5" d="M75 95 110 61 151 107 114 87 108 99 100 86Z" />
      <path fill="#558d87" d="M0 81 110 159 156 142 210 175 300 128V320H0Z" />
      <path fill="#326a68" d="M0 110 Q130 230 300 133V320H0Z" />
      <path fill="#fad5a2" d="M0 189H300V320H0Z" />
      <path fill="#245454" d="M0 156 Q65 195 147 198L44 215 300 265V320H0Z" />
      <path fill="#193e40" d="M300 160 Q256 204 182 214L252 222 65 320H300Z" />
      <path fill="#103137" d="M0 215 Q150 307 300 269V320H0Z" />
      <path
        d="M12 287 Q190 302 115 249 T178 171"
        stroke="#fff8d9"
        strokeWidth="2.5"
        strokeDasharray="5 6"
        strokeLinecap="round"
        fill="none"
      />
      <MapPin
        x={154}
        y={125}
        width={48}
        height={48}
        fill="var(--brand-accent)"
        color="white"
        strokeWidth={1.5}
      />
      <circle cx="178" cy="145" r="6" fill="white" />
    </svg>
  );
}

function Collaboration() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(#7569ad40_1px,transparent_1px)] bg-size-[14px_14px] bg-[#ded9fa]">
      <div className="relative w-48 max-w-[85%] -rotate-6 rounded-xl border border-white/20 bg-[#262532] p-4 font-mono text-[12px] leading-6 text-white shadow-[0_20px_32px_#43358844]">
        <div className="mb-3 flex gap-1.5">
          <i className="size-2 rounded-full bg-[#ff795f]" />
          <i className="size-2 rounded-full bg-[#ffd167]" />
          <i className="size-2 rounded-full bg-[#8adf97]" />
        </div>
        <span className="text-[#c7a3ff]">const</span> hello = () =&gt; {"{"}
        <br />
        <span className="ml-3 text-[#ffad86]">return</span>{" "}
        <span className="bg-violet-400/30 text-[#acf2b0] border-r-2 border-violet-400">
          &quot;Hello!&quot;
        </span>
        <br />
        {"}"}
        <MousePointer2
          className="absolute right-4 -bottom-1 fill-[#ff7542] text-white"
          size={34}
          strokeWidth={1.4}
        />
      </div>
    </div>
  );
}

function Community() {
  return (
    <svg
      viewBox="0 0 360 320"
      preserveAspectRatio="xMidYMid slice"
      className="absolute size-full bg-linear-to-b from-city-sky to-city-sun"
    >
      <circle cx="211" cy="104" r="55" className="fill-city-sun" />
      <path
        d="M0 185H33V131H87V191H221V152H275V100H323V181H360V320H0Z"
        className="fill-city-ink/20"
      />
      {[
        { x: 28, y: 156 },
        { x: 115, y: 63 },
        { x: 202, y: 128 },
        { x: 289, y: 186 },
      ].map(({ x, y }) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 268V15L58 0V268Z" className="fill-city-paper" />
          <path d="M58 0L86 15V268H58Z" className="fill-city-ink/80" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`translate(0 ${i * 25})`}>
              <path
                d="M9 25H19V39H9ZM26 25H36V39H26ZM43 25H53V39H43Z"
                className="fill-city-ink/80"
              />
              <path d="M5 39H56V43H5Z" className="fill-city-sky" />
            </g>
          ))}
        </g>
      ))}
      <path
        d="M0 252Q90 211 182 251T360 239V320H0Z"
        className="fill-city-ink"
      />
      <path d="M147 320V281a33 33 0 0 1 66 0v39" className="fill-city-sun" />
      <path
        d="M0 282Q104 251 148 294L100 320H0ZM212 293Q280 253 360 273V320H258Z"
        className="fill-city-sky/40"
      />
    </svg>
  );
}

function Diagram() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-diagram-paper bg-[radial-gradient(var(--color-diagram-dot)_1px,transparent_1px)] bg-size-[16px_16px]">
      <svg
        viewBox="0 0 240 210"
        className="w-full max-w-72 -rotate-6 fill-none stroke-diagram-ink"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M120 85V105H55V138M120 105H185V138M49 131L55 139L61 131M179 131L185 139L191 131" />
        <path d="M120 20L161 52L120 85L79 52Z" className="fill-diagram-node" />
        <rect
          x="19"
          y="146"
          width="72"
          height="42"
          rx="9"
          className="fill-city-sky"
        />
        <ellipse cx="185" cy="167" rx="37" ry="22" className="fill-city-sun" />
        <MousePointer2
          x={141}
          y={65}
          width={34}
          height={34}
          className="fill-brand stroke-diagram-paper"
        />
      </svg>
    </div>
  );
}

function RecordPlayer() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-music-light to-music-deep">
      <div className="relative grid size-44 place-items-center rounded-full bg-record shadow-xl">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            style={{ inset: 5 + i * 3 }}
            className="absolute rounded-full border border-city-paper/15"
          />
        ))}
        <div className="z-1 grid size-19 place-items-center rounded-full bg-music-light text-record">
          <Music2 size={32} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}

function School() {
  return (
    <div className="absolute inset-0 grid place-items-end justify-items-center bg-linear-to-b from-city-sky to-city-paper">
      <svg
        viewBox="0 0 360 200"
        className="size-full"
        preserveAspectRatio="xMidYMax meet"
      >
        <circle cx="256" cy="76" r="47" className="fill-city-sun" />
        <path
          d="M0 200V160Q44 112 104 152T237 153T360 147V200Z"
          className="fill-city-ink/40"
        />
        <path d="M180 54V12" className="stroke-city-ink" strokeWidth="3" />
        <path d="M181 12L215 22L181 33Z" className="fill-brand" />
        <path d="M49 109H311V200H49Z" className="fill-city-paper" />
        <path d="M37 110L55 88H305L323 110Z" className="fill-city-ink" />
        {[63, 95, 245, 277].map((x) => (
          <g key={x} transform={`translate(${x} 0)`} className="fill-city-ink">
            <path d="M0 124H20V149H0ZM0 161H20V186H0Z" />
          </g>
        ))}
        <path d="M128 200V88L180 48L232 88V200Z" className="fill-city-sun" />
        <path
          d="M116 95L180 46L244 95"
          className="fill-none stroke-brand"
          strokeWidth="10"
        />
        <circle
          cx="180"
          cy="102"
          r="19"
          className="fill-city-paper stroke-city-ink"
          strokeWidth="3"
        />
        <path
          d="M180 90V102L189 107"
          className="fill-none stroke-city-ink"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M155 200V159a25 25 0 0 1 50 0V200Z"
          className="fill-city-ink"
        />
      </svg>
    </div>
  );
}

const illustrations: Record<string, React.ComponentType> = {
  speaktra: Voice,
  turismo: Journey,
  textlo: Collaboration,
  portl: Community,
  excaliview: Diagram,
  "biku-music": RecordPlayer,
  "school-erp": School,
};

export function ProjectArt({ id, title }: { id: string; title: string }) {
  const Illustration = illustrations[id];
  return (
    <div aria-hidden="true" className="relative overflow-hidden rounded-2xl">
      {Illustration ? (
        <Illustration />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-secondary font-serif text-8xl text-secondary-foreground">
          {title.slice(0, 2)}
        </div>
      )}
    </div>
  );
}
