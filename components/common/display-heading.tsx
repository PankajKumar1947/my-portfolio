interface DisplayHeadingProps {
  as?: "h1" | "h2";
  id?: string;
  prefix?: string;
  accent: string;
  suffix?: string;
  hero?: boolean;
}

export function DisplayHeading({
  as: Heading = "h2",
  id,
  prefix,
  accent,
  suffix,
  hero,
}: DisplayHeadingProps) {
  const size = hero
    ? "mx-3 my-[19px] text-[clamp(46px,13vw,80px)] min-[801px]:text-[clamp(56px,7.2vw,112px)]"
    : Heading === "h1"
      ? "text-6xl sm:text-7xl"
      : "text-[clamp(40px,4vw,60px)]";

  return (
    <Heading
      id={id}
      className={`${size} scroll-mt-24 font-[550] leading-[1.06] tracking-[-.066em]`}
    >
      {prefix}{" "}
      <span
        className={`font-serif font-normal leading-none tracking-[-.067em] whitespace-nowrap ${hero ? "max-[801px]:block" : ""}`}
      >
        <span className="text-brand">{accent}</span>
        {suffix}
      </span>
    </Heading>
  );
}
