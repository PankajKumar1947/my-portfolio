interface DisplayHeadingProps {
  as?: "h1" | "h2";
  id?: string;
  prefix?: string;
  accent: string;
  suffix?: string;
}

export function DisplayHeading({
  as: Heading = "h2",
  id,
  prefix,
  accent,
  suffix,
}: DisplayHeadingProps) {
  const size = Heading === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl";

  return (
    <Heading
      id={id}
      className={`${size} scroll-mt-20 font-semibold tracking-tight`}
    >
      {prefix}{" "}
      <span
        className="font-serif font-normal whitespace-nowrap"
      >
        <span className="text-brand">{accent}</span>
        {suffix}
      </span>
    </Heading>
  );
}
