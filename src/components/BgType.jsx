// গাঢ় সেকশনের পেছনের ফাঁপা বড় অক্ষর (শুধু সাজ)
// line = রেখা কতটা স্পষ্ট, fill = ভেতরে কতটা সাদা ভরাট (০ থেকে ১)
export default function BgType({ top, bottom, line = 0.1, fill = 0 }) {
  const style = (size) => ({
    fontSize: size,
    color: `rgba(255,255,255,${fill})`,
    WebkitTextStroke: `2px rgba(255,255,255,${line})`,
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none overflow-hidden">
      {top && (
        <span
          className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap font-display font-bold uppercase leading-none"
          style={style("clamp(70px, 13vw, 280px)")}
        >
          {top}
        </span>
      )}
      {bottom && (
        <span
          className="absolute -bottom-[0.18em] right-0 whitespace-nowrap font-display font-bold uppercase leading-none"
          style={style("clamp(110px, 19vw, 400px)")}
        >
          {bottom}
        </span>
      )}
    </div>
  );
}