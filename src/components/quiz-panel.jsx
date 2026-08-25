import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";

export const NASA_QUIZ_URL =
  "https://science.nasa.gov/earth/multimedia/interactives/earth-quizzes/our-world-other-worlds/";

const CHIPS = ["Earth", "Worlds", "Compare", "NASA"];

function openQuiz() {
  if (Capacitor.isNativePlatform()) {
    // Capacitor 8 dropped App.openUrl; external https navigation is intercepted
    // and launched with ACTION_VIEW (system browser), same as the old API.
    if (typeof App.openUrl === "function") {
      App.openUrl({ url: NASA_QUIZ_URL });
      return;
    }
    window.location.assign(NASA_QUIZ_URL);
    return;
  }
  window.open(NASA_QUIZ_URL, "_blank", "noopener,noreferrer");
}

export function QuizPanel({ mode, focusedPlanet }) {
  if (mode !== "galaxy" || focusedPlanet) return null;

  return (
    <div
      className="absolute z-30 pointer-events-none"
      style={{
        top: "max(0.5rem, env(safe-area-inset-top))",
        right: "max(0.5rem, env(safe-area-inset-right))",
      }}
    >
      <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-2 shadow-xl pointer-events-auto w-[min(15.5rem,38vw)] text-xs">
        <span className="block text-[0.6rem] uppercase tracking-[0.16em] text-gray-400">
          Take a quiz
        </span>
        <p className="text-gray-300 text-[0.7rem] mt-1 leading-snug">
          NASA — Our World, Other Worlds
        </p>

        <div className="grid grid-cols-2 gap-1.5 mt-2">
          {CHIPS.map((label) => (
            <button
              key={label}
              type="button"
              className="w-full px-2 py-1 rounded text-[0.7rem] border transition-all bg-black/40 border-white/20 text-gray-300"
              onClick={openQuiz}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="w-full mt-1.5 px-2 py-1 rounded text-[0.7rem] border transition-all bg-blue-500/30 border-blue-400 text-white"
          onClick={openQuiz}
        >
          Open quiz
        </button>
      </div>
    </div>
  );
}
