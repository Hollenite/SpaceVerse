import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { getObjectInfo } from "../data/object-catalog";

export function SpaceInfoPanel({
  mode,
  focus,
  activeInnerSpace,
  isWarping,
  isBackAnimating,
  focusedPlanet,
  onSetFocusMilkyWay,
  onSetFocusSun,
  onSetFocusSirius,
  onSetFocusAlpha,
  onBackToMilkyWay,
  onPlanetButtonClick,
  onResetSolarSystemView,
  onResetSiriusView,
  onResetAlphaView,
  onSetFocusBetelgeuse,
  onResetBetelgeuseView,
  onSetFocusNaos,
  onResetNaosView,
  onSetFocusAntares,
  onResetAntaresView,
  onSetFocusCapella,
  onResetCapellaView,
  onSetFocusCastor,
  onResetCastorView,
  onSetFocusSagittarius,
  onResetSagittariusView,
  onSetFocusKepler22,
  onResetKepler22View,
  onSetFocusVega,
  onResetVegaView,
}) {
  const inGalaxy = mode === "galaxy";
  const inSolarSystem = mode === "inner" && activeInnerSpace === "sun";
  const inSiriusSystem = mode === "inner" && activeInnerSpace === "sirius";
  const inAlphaSystem =
    mode === "inner" && activeInnerSpace === "alphaCentauri";
  const inBetelgeuseSystem =
    mode === "inner" && activeInnerSpace === "betelgeuse";
  const inNaosSystem = mode === "inner" && activeInnerSpace === "naos";
  const inAntaresSystem = mode === "inner" && activeInnerSpace === "antares";
  const inCapellaSystem = mode === "inner" && activeInnerSpace === "capella";
  const inCastorSystem = mode === "inner" && activeInnerSpace === "castor";
  const inSagittariusSystem =
    mode === "inner" && activeInnerSpace === "sagittarius";
  const inKepler22System = mode === "inner" && activeInnerSpace === "kepler22";
  const inVegaSystem = mode === "inner" && activeInnerSpace === "vega";

  const freeSpaceSolarOrbiters = {
    Earth: ["ISS", "Hubble"],
    // Mars: ["..."],
    // Jupiter: ["..."],
  };

  const freeSpaceSolarProbes = ["Voyager 1", "New Horizons"];

  const inEarthSystem =
    focusedPlanet === "Earth" ||
    focusedPlanet === "Moon" ||
    focusedPlanet === "ISS" ||
    focusedPlanet === "Hubble";

  const inMarsSystem =
    focusedPlanet === "Mars" ||
    focusedPlanet === "Phobos" ||
    focusedPlanet === "Deimos";

  const inJupiterSystem =
    focusedPlanet === "Jupiter" ||
    focusedPlanet === "Io" ||
    focusedPlanet === "Europa" ||
    focusedPlanet === "Ganymede" ||
    focusedPlanet === "Callisto" ||
    focusedPlanet === "Amalthea" ||
    focusedPlanet === "Himalia" ||
    focusedPlanet === "Pasiphae" ||
    focusedPlanet === "Elara" ||
    focusedPlanet === "Thebe";

  const inSaturnSystem =
    focusedPlanet === "Saturn" ||
    focusedPlanet === "Titan" ||
    focusedPlanet === "Rhea" ||
    focusedPlanet === "Dione" ||
    focusedPlanet === "Tethys" ||
    focusedPlanet === "Enceladus" ||
    focusedPlanet === "Mimas" ||
    focusedPlanet === "Iapetus";

  const inUranusSystem =
    focusedPlanet === "Uranus" ||
    focusedPlanet === "Miranda" ||
    focusedPlanet === "Ariel" ||
    focusedPlanet === "Umbriel" ||
    focusedPlanet === "Titania" ||
    focusedPlanet === "Oberon";

  const inNeptuneSystem =
    focusedPlanet === "Neptune" ||
    focusedPlanet === "Proteus" ||
    focusedPlanet === "Triton";

  const starAndPlanets = [
    "Sun",
    "Mercury",
    "Venus",
    "Earth",
    "Mars",
    "Jupiter",
    "Saturn",
    "Uranus",
    "Neptune",
  ];

  const dwarfPlanets = ["Pluto", "Haumea", "Makemake", "Eris", "Ceres"];
  const beltRegions = ["Asteroid Belt", "Kuiper Belt"];
  const siriusBodies = ["Sirius A", "Sirius B"];
  const alphaBodies = ["Rigil Kentaurus", "Toliman", "Proxima Centauri"];
  const antaresBodies = ["Antares A", "Antares B"];
  const capellaBodies = ["Capella Aa", "Capella Ab", "Capella H", "Capella L"];
  const castorBodies = [
    "Castor Aa",
    "Castor Ab",
    "Castor Ba",
    "Castor Bb",
    "YY Gem A (Ca)",
    "YY Gem B (Cb)",
  ];

  const sagittariusBodies = ["Sagittarius A*", "S2", "S0-102", "S38", "S62"];
  const kepler22Bodies = ["Kepler-22", "Kepler-22b"];
  const vegaBodies = ["Vega"];

  const handleFocusClick = (e, name) => {
    e.stopPropagation();
    onPlanetButtonClick?.(name);
  };

  const renderBodyButton = (name) => (
    <button
      key={name}
      className={`px-1.5 py-1 rounded text-[0.7rem] border transition-all
        ${
          focusedPlanet === name
            ? "bg-white text-black border-white"
            : "bg-black/40 border-white/30 text-gray-300"
        }`}
      onClick={(e) => handleFocusClick(e, name)}
      disabled={isWarping || isBackAnimating}
    >
      {name}
    </button>
  );

  const renderSmallButton = (name) => (
    <button
      key={name}
      className={`px-1.5 py-0.5 rounded text-[0.65rem] border transition-all
        ${
          focusedPlanet === name
            ? "bg-white text-black border-white"
            : "bg-black/40 border-white/30 text-gray-300"
        }`}
      onClick={(e) => handleFocusClick(e, name)}
      disabled={isWarping || isBackAnimating}
    >
      {name}
    </button>
  );

  const inInterstellar =
    !inGalaxy &&
    !inSolarSystem &&
    !inSiriusSystem &&
    !inAlphaSystem &&
    !inBetelgeuseSystem &&
    !inNaosSystem &&
    !inAntaresSystem &&
    !inCapellaSystem &&
    !inCastorSystem &&
    !inSagittariusSystem &&
    !inKepler22System &&
    !inVegaSystem;

  const [navOpen, setNavOpen] = useState(true);

  const focusedInfo = getObjectInfo(focusedPlanet);

  const locationLabel = inGalaxy
    ? "Milky Way Galaxy"
    : inSolarSystem
      ? "Solar System"
      : inSiriusSystem
        ? "Sirius System"
        : inAlphaSystem
          ? "Alpha Centauri System"
          : inBetelgeuseSystem
            ? "Betelgeuse System"
            : inNaosSystem
              ? "Naos System"
              : inAntaresSystem
                ? "Antares System"
                : inCapellaSystem
                  ? "Capella System"
                  : inCastorSystem
                    ? "Castor System"
                    : inSagittariusSystem
                      ? "Sagittarius A* (Galactic Center)"
                      : inKepler22System
                        ? "Kepler-22 System"
                        : inVegaSystem
                          ? "Vega System"
                          : "Interstellar Space";

  return (
    <div
      className="absolute z-30 pointer-events-none"
      style={{
        top: "max(0.5rem, env(safe-area-inset-top))",
        left: "max(0.5rem, env(safe-area-inset-left))",
      }}
    >
      <div className="flex flex-row gap-2 items-start">
        <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-2 shadow-xl pointer-events-auto w-[min(15.5rem,38vw)] text-xs">
          {/* Location */}
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="text-white text-sm font-semibold leading-snug min-w-0">
              <span className="block text-[0.6rem] uppercase tracking-[0.16em] text-gray-400">
                Current location
              </span>
              <span className="block mt-0.5">{locationLabel}</span>
            </div>
            <button
              type="button"
              className="shrink-0 h-7 w-7 inline-flex items-center justify-center rounded-md border border-white/20 bg-black/40 text-gray-200"
              onClick={() => setNavOpen((open) => !open)}
              aria-expanded={navOpen}
              aria-label={navOpen ? "Hide destinations" : "Show destinations"}
            >
              {navOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          {/* Distance / info */}
          <div
            className={`text-gray-300 text-[0.7rem] mb-2 leading-snug ${
              focusedPlanet || !navOpen ? "hidden" : ""
            }`}
          >
            {inGalaxy && (
              <>
                <div className="font-medium text-xs">Distance</div>
                <div className="mt-0.5">~26,000 light-years from Earth</div>
                <div className="text-gray-400 text-[0.8rem] mt-1">
                  Tap a destination to fly in and enter that system.
                </div>
              </>
            )}

            {(inSolarSystem ||
              inSiriusSystem ||
              inAlphaSystem ||
              inBetelgeuseSystem ||
              inNaosSystem ||
              inAntaresSystem ||
              inCapellaSystem ||
              inCastorSystem ||
              inSagittariusSystem ||
              inKepler22System ||
              inVegaSystem) &&
              focusedPlanet &&
              focusedInfo && (
                <>
                  <div className="font-medium text-lg">{focusedInfo.type}</div>
                  <div className="mt-0.5">{focusedInfo.distance}</div>
                  <div className="text-gray-400 text-[0.9rem] mt-1">
                    Open the info card for mission facts and a short briefing.
                  </div>
                </>
              )}

            {inSolarSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">You are inside our Solar System.</div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Click on planets in the scene, or use the shortcuts below to
                  jump to a specific body.
                </div>
              </>
            )}

            {inSiriusSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Sirius binary star system.
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Use the buttons below or click directly on the stars to focus
                  on Sirius A or Sirius B.
                </div>
              </>
            )}

            {inAlphaSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Alpha Centauri triple star system.
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Focus on Rigil Kentaurus, Toliman, or the distant Proxima
                  Centauri using the buttons below or by clicking the stars.
                </div>
              </>
            )}
            {inBetelgeuseSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Betelgeuse system (single star scene).
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Click the star or use the button below to focus.
                </div>
              </>
            )}

            {inNaosSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Naos system (single star scene).
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Click the star or use the button below to focus.
                </div>
              </>
            )}

            {inAntaresSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Antares binary star system.
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Focus on Antares A (red supergiant) or Antares B (blue-white
                  companion).
                </div>
              </>
            )}

            {inCapellaSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Capella multi-star system.
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Focus on Capella Aa, Ab, H, or L using the buttons below or by
                  clicking the stars.
                </div>
              </>
            )}

            {inCastorSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Castor sextuple star system.
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Castor A (Aa–Ab) and Castor B (Ba–Bb) form a wide pair. YY Gem
                  (Ca–Cb) is a distant third binary.
                </div>
              </>
            )}

            {inSagittariusSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are near Sagittarius A* (Galactic Center).
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Focus on Sagittarius A* for a close-up core view, or select
                  S-stars to see orbiting targets.
                </div>
              </>
            )}

            {inKepler22System && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Kepler-22 system.
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Focus the host star or Kepler-22b using the buttons below.
                </div>
              </>
            )}

            {inVegaSystem && !focusedPlanet && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  You are inside the Vega system (single star scene).
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  Click Vega or use the button below to focus.
                </div>
              </>
            )}

            {inInterstellar && (
              <>
                <div className="font-medium text-xs">Overview</div>
                <div className="mt-0.5">
                  Navigating through interstellar space between stars.
                </div>
                <div className="text-gray-400 text-[0.9rem] mt-1">
                  This region can host additional inner scenes in the future.
                </div>
              </>
            )}
          </div>

          <div
            className={`${navOpen ? "block" : "hidden"} space-y-1.5 space-scroll max-h-[62vh] overflow-y-auto pr-1`}
          >
            {inGalaxy && (
              <>
                <div className="text-gray-400 text-[0.9rem] mb-1">
                  Select destination:
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                      ${
                        focus === "milkyWay"
                          ? "bg-blue-500/30 border-blue-400 text-white"
                          : "bg-black/40 border-white/20 text-gray-300"
                      }`}
                    onClick={onSetFocusMilkyWay}
                    disabled={isWarping}
                  >
                    Galaxy
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                          ${
                            focus === "sagittarius"
                              ? "bg-purple-500/30 border-purple-400 text-white"
                              : "bg-black/40 border-white/20 text-gray-300"
                          }`}
                    onClick={onSetFocusSagittarius}
                    disabled={isWarping}
                  >
                    Sagittarius A*
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                      ${
                        focus === "sun"
                          ? "bg-yellow-500/30 border-yellow-400 text-white"
                          : "bg-black/40 border-white/20 text-gray-300"
                      }`}
                    onClick={onSetFocusSun}
                    disabled={isWarping}
                  >
                    Solar System
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                          ${
                            focus === "kepler22"
                              ? "bg-emerald-500/30 border-emerald-400 text-white"
                              : "bg-black/40 border-white/20 text-gray-300"
                          }`}
                    onClick={onSetFocusKepler22}
                    disabled={isWarping}
                  >
                    Kepler-22
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                      ${
                        focus === "sirius"
                          ? "bg-sky-500/30 border-sky-400 text-white"
                          : "bg-black/40 border-white/20 text-gray-300"
                      }`}
                    onClick={onSetFocusSirius}
                    disabled={isWarping}
                  >
                    Sirius System
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                      ${
                        focus === "alphaCentauri"
                          ? "bg-emerald-500/30 border-emerald-400 text-white"
                          : "bg-black/40 border-white/20 text-gray-300"
                      }`}
                    onClick={onSetFocusAlpha}
                    disabled={isWarping}
                  >
                    Alpha Centauri
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                          ${
                            focus === "vega"
                              ? "bg-indigo-500/30 border-indigo-400 text-white"
                              : "bg-black/40 border-white/20 text-gray-300"
                          }`}
                    onClick={onSetFocusVega}
                    disabled={isWarping}
                  >
                    Vega
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                      ${
                        focus === "betelgeuse"
                          ? "bg-rose-500/30 border-rose-400 text-white"
                          : "bg-black/40 border-white/20 text-gray-300"
                      }`}
                    onClick={onSetFocusBetelgeuse}
                    disabled={isWarping}
                  >
                    Betelgeuse
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                                ${
                                  focus === "naos"
                                    ? "bg-cyan-500/30 border-cyan-400 text-white"
                                    : "bg-black/40 border-white/20 text-gray-300"
                                }`}
                    onClick={onSetFocusNaos}
                    disabled={isWarping}
                  >
                    Naos
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                            ${
                              focus === "antares"
                                ? "bg-red-500/30 border-red-400 text-white"
                                : "bg-black/40 border-white/20 text-gray-300"
                            }`}
                    onClick={onSetFocusAntares}
                    disabled={isWarping}
                  >
                    Antares
                  </button>

                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                      ${
                        focus === "capella"
                          ? "bg-amber-500/30 border-amber-400 text-white"
                          : "bg-black/40 border-white/20 text-gray-300"
                      }`}
                    onClick={onSetFocusCapella}
                    disabled={isWarping}
                  >
                    Capella
                  </button>
                  <button
                    className={`w-full px-2 py-1 rounded text-[0.7rem] border transition-all
                      ${
                        focus === "castor"
                          ? "bg-blue-500/30 border-blue-400 text-white"
                          : "bg-black/40 border-white/20 text-gray-300"
                      }`}
                    onClick={onSetFocusCastor}
                    disabled={isWarping}
                  >
                    Castor
                  </button>
                </div>
              </>
            )}

            {mode === "inner" && (
              <>
                <button
                  className="w-full px-2 py-1 rounded text-[0.7rem] border border-blue-400/50 bg-blue-500/20 text-blue-200"
                  onClick={onBackToMilkyWay}
                  disabled={isWarping || isBackAnimating}
                >
                  ← Back to Milky Way
                </button>

                {inSolarSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select celestial body:
                    </div>

                    <div className="mb-2">
                      <div className="text-gray-400 text-[0.8rem] uppercase tracking-wide mb-1">
                        Star & planets
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {starAndPlanets.map(renderBodyButton)}
                      </div>
                    </div>

                    <div className="mb-2">
                      <div className="text-gray-400 text-[0.8rem] uppercase tracking-wide mb-1">
                        Dwarf planets
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {dwarfPlanets.map(renderBodyButton)}
                      </div>
                    </div>

                    <div className="mb-2">
                      <div className="text-gray-400 text-[0.8rem] uppercase tracking-wide mb-1">
                        Belts & regions
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {beltRegions.map(renderBodyButton)}
                      </div>
                    </div>

                    {/* probes / spacecraft (planet'e bağlı değil) */}
                    {freeSpaceSolarProbes.length > 0 && (
                      <div className="mb-2">
                        <div className="text-gray-400 text-[0.8rem] uppercase tracking-wide mb-1 whitespace-normal break-words leading-tight">
                          Probes & spacecraft
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {freeSpaceSolarProbes.map(renderBodyButton)}
                        </div>
                      </div>
                    )}

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetSolarSystemView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inSiriusSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {siriusBodies.map(renderBodyButton)}
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetSiriusView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inAlphaSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {alphaBodies.map(renderBodyButton)}
                      <div
                        className="opacity-0 pointer-events-none"
                        aria-hidden="true"
                      >
                        placeholder
                      </div>
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetAlphaView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inBetelgeuseSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {["Betelgeuse"].map(renderBodyButton)}
                      <div
                        className="opacity-0 pointer-events-none"
                        aria-hidden="true"
                      >
                        placeholder
                      </div>
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetBetelgeuseView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inNaosSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {["Naos"].map(renderBodyButton)}
                      <div
                        className="opacity-0 pointer-events-none"
                        aria-hidden="true"
                      >
                        placeholder
                      </div>
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetNaosView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inAntaresSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {antaresBodies.map(renderBodyButton)}
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetAntaresView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inCapellaSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {capellaBodies.map(renderBodyButton)}
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetCapellaView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inCastorSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {castorBodies.map(renderBodyButton)}
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetCastorView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inSagittariusSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select target:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {sagittariusBodies.map(renderBodyButton)}
                      <div
                        className="opacity-0 pointer-events-none"
                        aria-hidden="true"
                      >
                        placeholder
                      </div>
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetSagittariusView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inKepler22System && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select target:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {kepler22Bodies.map(renderBodyButton)}
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetKepler22View}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}

                {inVegaSystem && (
                  <>
                    <div className="text-gray-400 text-[0.9rem] mb-1">
                      Select star:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-1">
                      {vegaBodies.map(renderBodyButton)}
                      <div
                        className="opacity-0 pointer-events-none"
                        aria-hidden="true"
                      >
                        placeholder
                      </div>
                    </div>

                    <button
                      className="w-full px-2 py-1 rounded text-[0.7rem] border border-gray-500/50 bg-black/60 text-gray-300 mt-1"
                      onClick={onResetVegaView}
                      disabled={isWarping || isBackAnimating}
                    >
                      Reset View
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {inSolarSystem &&
          (inEarthSystem ||
            inMarsSystem ||
            inJupiterSystem ||
            inSaturnSystem ||
            inUranusSystem ||
            inNeptuneSystem) && (
            <div className="flex flex-col gap-1.5 pointer-events-auto max-w-[12rem]">
              {/* Earth system */}
              {inEarthSystem && (
                <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-1.5 shadow-xl">
                  <div className="text-gray-300 text-[0.65rem] font-medium mb-1">
                    Around{" "}
                    <span className="text-gray-100 font-semibold">Earth</span>
                  </div>
                  {/* Moon */}
                  <div className="mb-2">
                    <div className="text-gray-400 text-[0.72rem] uppercase tracking-wide mb-1">
                      Moon
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {renderSmallButton("Moon")}
                    </div>
                  </div>

                  {/* Orbiters */}
                  {(freeSpaceSolarOrbiters.Earth ?? []).length > 0 && (
                    <div>
                      <div className="text-gray-400 text-[0.72rem] uppercase tracking-wide mb-1">
                        Orbiters
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {(freeSpaceSolarOrbiters.Earth ?? []).map(
                          renderSmallButton,
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Mars system */}
              {inMarsSystem && (
                <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-1.5 shadow-xl">
                  <div className="text-gray-300 text-[0.65rem] font-medium mb-1">
                    Moons of{" "}
                    <span className="text-gray-100 font-semibold">Mars</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {["Phobos", "Deimos"].map(renderSmallButton)}
                  </div>
                </div>
              )}

              {/* Jupiter system */}
              {inJupiterSystem && (
                <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-1.5 shadow-xl">
                  <div className="text-gray-300 text-[0.65rem] font-medium mb-1">
                    Moons of{" "}
                    <span className="text-gray-100 font-semibold">Jupiter</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {[
                      "Io",
                      "Europa",
                      "Ganymede",
                      "Callisto",
                      "Amalthea",
                      "Thebe",
                      "Himalia",
                      "Elara",
                      "Pasiphae",
                    ].map(renderSmallButton)}
                  </div>
                </div>
              )}

              {/* Saturn system */}
              {inSaturnSystem && (
                <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-1.5 shadow-xl">
                  <div className="text-gray-300 text-[0.65rem] font-medium mb-1">
                    Moons of{" "}
                    <span className="text-gray-100 font-semibold">Saturn</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {[
                      "Titan",
                      "Rhea",
                      "Dione",
                      "Tethys",
                      "Enceladus",
                      "Mimas",
                      "Iapetus",
                    ].map(renderSmallButton)}
                  </div>
                </div>
              )}

              {/* Uranus system */}
              {inUranusSystem && (
                <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-1.5 shadow-xl">
                  <div className="text-gray-300 text-[0.65rem] font-medium mb-1">
                    Moons of{" "}
                    <span className="text-gray-100 font-semibold">Uranus</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {["Miranda", "Ariel", "Umbriel", "Titania", "Oberon"].map(
                      renderSmallButton,
                    )}
                  </div>
                </div>
              )}

              {/* Neptune system */}
              {inNeptuneSystem && (
                <div className="bg-black/70 backdrop-blur-sm border border-white/20 rounded-xl p-1.5 shadow-xl">
                  <div className="text-gray-300 text-[0.65rem] font-medium mb-1">
                    Moons of{" "}
                    <span className="text-gray-100 font-semibold">Neptune</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {["Proteus", "Triton"].map(renderSmallButton)}
                  </div>
                </div>
              )}
            </div>
          )}
      </div>
    </div>
  );
}
