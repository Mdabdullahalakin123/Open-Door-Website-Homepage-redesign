// যেকোনো YouTube লিংক থেকে ১১ অক্ষরের ভিডিও আইডি বের করে
export function getYouTubeId(url = "") {
  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/
  );
  return m ? m[1] : "";
}