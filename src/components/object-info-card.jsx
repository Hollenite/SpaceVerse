import { ChevronDown, ChevronUp } from "lucide-react";
import { getObjectInfo } from "../data/object-catalog";
import { ACCENT_BORDER } from "../lib/device";

export function ObjectInfoCard({ objectName, expanded, onToggle }) {
  const info = getObjectInfo(objectName);
  if (!info) return null;

  const borderClass = ACCENT_BORDER[info.accent] ?? ACCENT_BORDER.white;

  return (
    <div
      className="absolute z-40 pointer-events-none"
      style={{
        top: "max(0.5rem, env(safe-area-inset-top))",
        right: "max(0.5rem, env(safe-area-inset-right))",
      }}
    >
      <div
        className={`pointer-events-auto bg-black/75 backdrop-blur-sm border ${borderClass} rounded-xl shadow-xl w-[min(18.5rem,42vw)] ${
          expanded
            ? "p-3 max-h-[78vh] overflow-y-auto space-scroll"
            : "px-2.5 py-1.5"
        }`}
        role="dialog"
        aria-labelledby="object-info-title"
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[0.6rem] uppercase tracking-[0.16em] text-gray-400">
              {info.type}
            </span>
            <h2
              id="object-info-title"
              className="text-white text-base font-semibold leading-snug mt-0.5 truncate"
            >
              {info.name}
            </h2>
            {expanded && info.subtitle ? (
              <p className="text-gray-400 text-xs mt-0.5 leading-snug">
                {info.subtitle}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onToggle}
            className="shrink-0 h-8 w-8 inline-flex items-center justify-center rounded-lg border border-white/20 bg-black/40 text-gray-200 hover:bg-white/10"
            aria-label={expanded ? "Collapse info card" : "Expand info card"}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {expanded ? (
          <>
            {info.distance ? (
              <p className="text-gray-300 text-xs leading-snug mt-2 mb-1.5">
                {info.distance}
              </p>
            ) : null}

            <p className="text-gray-300 text-xs leading-relaxed">{info.summary}</p>

            {info.facts?.length > 0 ? (
              <dl className="mt-2 grid grid-cols-1 gap-1">
                {info.facts.map((item) => (
                  <div
                    key={`${item.label}-${item.value}`}
                    className="flex items-baseline justify-between gap-2 border-t border-white/10 pt-1 first:border-t-0 first:pt-0"
                  >
                    <dt className="text-[0.6rem] uppercase tracking-[0.12em] text-gray-500 shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-gray-200 text-xs text-right leading-snug">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <p className="text-gray-500 text-[0.6rem] mt-2 leading-snug">
              Collapse to keep the view locked on this object.
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}
