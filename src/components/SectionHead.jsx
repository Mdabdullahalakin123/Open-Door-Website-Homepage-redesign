// প্রতিটা সেকশনের একই ছাঁচ: ছোট লেবেল → বড় শিরোনাম (একটা অংশে রঙের জোর)
function Accent({ text, accent }) {
  if (!accent || !text.includes(accent)) return text;
  const [before, after] = text.split(accent);
  return (
    <>
      {before}
      <span className="text-brand">{accent}</span>
      {after}
    </>
  );
}

const sizes = {
  lg: "text-[clamp(38px,4.8vw,88px)]",
  md: "text-[clamp(28px,3.4vw,64px)]",
};

export default function SectionHead({
  eyebrow,
  title,
  accent,
  as: Tag = "h2",
  align = "left",
  size = "lg",
  upper = true,
  light = false,
  className = "",
}) {
  const center = align === "center";

  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      {eyebrow ? (
        <p
          className={`flex items-center gap-3 font-nav text-sm font-bold uppercase tracking-[.18em] ${
            center ? "justify-center" : ""
          } ${light ? "text-white/70" : "text-brand-dark"}`}
        >
          <span aria-hidden="true" className="h-0.5 w-10 shrink-0 bg-brand" />
          {eyebrow}
        </p>
      ) : (
        <span
          aria-hidden="true"
          className={`block h-1 w-14 bg-brand ${center ? "mx-auto" : ""}`}
        />
      )}

      <Tag
        className={`mt-4 font-display font-bold leading-[1.02] tracking-tight ${sizes[size]} ${
          upper ? "uppercase" : ""
        } ${light ? "text-white" : ""}`}
      >
        <Accent text={title} accent={accent} />
      </Tag>
    </div>
  );
}