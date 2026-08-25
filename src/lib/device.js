export function prefersMobileQuality() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(max-width: 767px)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  );
}

export const ACCENT_BORDER = {
  white: "border-white/25",
  yellow: "border-yellow-400/45",
  amber: "border-amber-400/45",
  orange: "border-orange-400/45",
  stone: "border-stone-400/40",
  sky: "border-sky-400/45",
  rose: "border-rose-400/45",
  red: "border-red-400/45",
  blue: "border-blue-400/45",
  cyan: "border-cyan-400/45",
  pink: "border-pink-400/45",
  purple: "border-purple-400/45",
  emerald: "border-emerald-400/45",
  indigo: "border-indigo-400/45",
};
