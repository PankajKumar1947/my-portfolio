import { Mic, MousePointer2, MapPin } from "lucide-react";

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
        fill="#ed501a"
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

export function ProjectArt({ id, title }: { id: string; title: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl"
    >
      {id === "speaktra" ? (
        <Voice />
      ) : id === "turismo" ? (
        <Journey />
      ) : id === "textlo" ? (
        <Collaboration />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-orange-100 to-orange-300 font-serif text-8xl text-orange-900">
          {title.slice(0, 2)}
        </div>
      )}
    </div>
  );
}
