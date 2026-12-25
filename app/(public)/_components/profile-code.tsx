"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/config";

function CodeLine({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <span
      data-line={number}
      className="relative block pl-[2.6em] whitespace-pre-wrap before:absolute before:left-0 before:w-[2.6em] before:text-center before:text-[#929297] before:select-none before:content-[attr(data-line)] min-[551px]:pl-[4.6em] min-[551px]:before:w-[4.6em]"
    >
      {children}
    </span>
  );
}

export function ProfileCode() {
  const code = useRef<HTMLElement>(null);
  const [status, setStatus] = useState("Copy code");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code.current!.innerText);
      setStatus("Copied");
    } catch {
      setStatus("Select the code to copy");
    }
    setTimeout(() => setStatus("Copy code"), 2200);
  }

  return (
    <div className="w-full rounded-2xl border border-[#161617] bg-linear-125 from-[#29292b] to-[#19191b] text-left shadow-[0_24px_48px_-18px_rgba(0,0,0,0.28),inset_0_1px_1px_#ffffff22] dark:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.65),inset_0_1px_1px_#ffffff22]">
      <div className="relative flex h-10 items-center justify-center border-b border-white/8 text-xs font-medium text-[#c9c9cb] min-[551px]:h-11 min-[551px]:text-sm">
        <span
          className="absolute left-3.5 flex gap-1.25 *:size-2.25 *:rounded-full min-[551px]:left-5 min-[551px]:gap-1.75 min-[551px]:*:size-2.75"
          aria-hidden="true"
        >
          <i className="bg-[#ff6159]" />
          <i className="bg-[#ffbd44]" />
          <i className="bg-[#28c941]" />
        </span>
        <span className="flex items-center gap-2">
          <b className="text-[#75baff] text-xs">TS</b> pankaj.ts
        </span>
        <button
          onClick={copy}
          aria-label="Copy code"
          title="Copy code"
          className="absolute right-3 cursor-pointer p-2 hover:text-white"
        >
          {status === "Copied" ? <Check size={17} /> : <Copy size={17} />}
          <span
            role="status"
            className={
              status === "Copy code"
                ? "sr-only"
                : "absolute right-full top-1.5 rounded bg-black px-2 text-xs leading-6 whitespace-nowrap"
            }
          >
            {status}
          </span>
        </button>
      </div>
      <code
        ref={code}
        className="block pt-[21px] pb-6.5 font-mono text-[clamp(11px,2.45vw,16px)] leading-[1.78] text-[#eeeef0]"
      >
        <CodeLine number={1}>
          <span className="text-[#ff9970]">const</span>{" "}
          <span className="text-[#92c8ff]">developer</span> = {"{"}
        </CodeLine>
        <CodeLine number={2}>
          {"  "}name:{" "}
          <span className="text-[#b4d99d]">&quot;{profile.name}&quot;</span>,
        </CodeLine>
        <CodeLine number={3}>
          {"  "}role:{" "}
          <span className="text-[#b4d99d]">&quot;{profile.tagline}&quot;</span>,
        </CodeLine>
        <CodeLine number={4}>
          {"  "}location:{" "}
          <span className="text-[#b4d99d]">&quot;{profile.location}&quot;</span>
          ,
        </CodeLine>
        <CodeLine number={5}>
          {"  "}stack: [
          <span className="text-[#b4d99d]">&quot;Next.js&quot;</span>,{" "}
          <span className="text-[#b4d99d]">&quot;NestJS&quot;</span>,{" "}
          <span className="text-[#b4d99d]">&quot;TypeScript&quot;</span>],
        </CodeLine>
        <CodeLine number={6}>
          {"  "}openToWork: <span className="text-[#cba7ff]">true</span>,
        </CodeLine>
        <CodeLine number={7}>
          {"};"}
          <i
            aria-hidden="true"
            className="ml-0.75 inline-block h-[1.1em] w-0.5 bg-[#ff7947] align-[-.18em]"
          />
        </CodeLine>
      </code>
    </div>
  );
}
