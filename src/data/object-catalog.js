function entry({
  name,
  type,
  subtitle,
  summary,
  distance,
  facts = [],
  accent = "white",
}) {
  return { name, type, subtitle, summary, distance, facts, accent };
}

const fact = (label, value) => ({ label, value });

export const OBJECT_CATALOG = {
  Sun: entry({
    name: "Sun",
    type: "Star",
    subtitle: "G-type main-sequence star",
    distance: "Center of the Solar System",
    summary:
      "The Sun is a G2V star that holds the Solar System together and supplies nearly all of its light and heat. About 4.6 billion years old, it fuses hydrogen into helium in its core and will eventually swell into a red giant.",
    facts: [
      fact("Spectral type", "G2V"),
      fact("Diameter", "~1.39 million km"),
      fact("Mass", "333,000 Earths"),
      fact("Age", "~4.6 billion years"),
    ],
    accent: "yellow",
  }),

  Mercury: entry({
    name: "Mercury",
    type: "Planet",
    subtitle: "Innermost terrestrial world",
    distance: "0.39 AU from the Sun",
    summary:
      "Mercury is a cratered, airless rock scorched by the Sun. Days last longer than its year, and surface temperatures swing from blazing noon to cryogenic night.",
    facts: [
      fact("Distance", "0.39 AU"),
      fact("Diameter", "4,879 km"),
      fact("Moons", "None"),
      fact("Day length", "176 Earth days"),
    ],
    accent: "stone",
  }),

  Venus: entry({
    name: "Venus",
    type: "Planet",
    subtitle: "Hottest planet in the Solar System",
    distance: "0.72 AU from the Sun",
    summary:
      "Venus is a twin of Earth in size, wrapped in a crushing CO₂ atmosphere and sulfuric-acid clouds. A runaway greenhouse keeps the surface hot enough to melt lead.",
    facts: [
      fact("Distance", "0.72 AU"),
      fact("Diameter", "12,104 km"),
      fact("Surface temp", "~465 °C"),
      fact("Atmosphere", "CO₂, 90× Earth pressure"),
    ],
    accent: "amber",
  }),

  Earth: entry({
    name: "Earth",
    type: "Planet",
    subtitle: "Our home world",
    distance: "1 AU from the Sun",
    summary:
      "Earth is the only known world with liquid oceans, a protective magnetic field, and life. One astronomical unit from the Sun, it hosts the Moon, ISS, and Hubble in nearby space.",
    facts: [
      fact("Distance", "1 AU"),
      fact("Diameter", "12,742 km"),
      fact("Moons", "1 (the Moon)"),
      fact("Orbiters", "ISS, Hubble"),
    ],
    accent: "sky",
  }),

  Moon: entry({
    name: "Moon",
    type: "Moon",
    subtitle: "Earth’s natural satellite",
    distance: "384,400 km from Earth",
    summary:
      "The Moon formed from a giant impact early in Earth’s history. Its tidally locked face and cratered highlands have been visited by Apollo crews and still shape Earth’s tides.",
    facts: [
      fact("Distance", "384,400 km"),
      fact("Diameter", "3,475 km"),
      fact("Orbital period", "27.3 days"),
      fact("Parent", "Earth"),
    ],
    accent: "stone",
  }),

  ISS: entry({
    name: "ISS",
    type: "Spacecraft",
    subtitle: "International Space Station",
    distance: "Low Earth Orbit ~400 km",
    summary:
      "The ISS is a crewed laboratory circling Earth about every 90 minutes. Assembled in orbit from 1998, it is a partnership of NASA, Roscosmos, ESA, JAXA, and CSA.",
    facts: [
      fact("Altitude", "~400 km"),
      fact("Orbit period", "~90 minutes"),
      fact("Crew", "Typically 7"),
      fact("First module", "1998"),
    ],
    accent: "sky",
  }),

  Hubble: entry({
    name: "Hubble",
    type: "Space telescope",
    subtitle: "NASA/ESA observatory in LEO",
    distance: "Low Earth Orbit ~540 km",
    summary:
      "The Hubble Space Telescope has rewritten astronomy since 1990, capturing deep fields, distant galaxies, and nebulae above Earth’s atmosphere. Servicing missions kept its 2.4 m mirror seeing farther than any ground telescope of its era.",
    facts: [
      fact("Altitude", "~540 km"),
      fact("Orbit period", "~95 minutes"),
      fact("Launch", "24 April 1990"),
      fact("Primary mirror", "2.4 m"),
      fact("Parent", "Earth"),
    ],
    accent: "sky",
  }),

  Mars: entry({
    name: "Mars",
    type: "Planet",
    subtitle: "The red planet",
    distance: "1.52 AU from the Sun",
    summary:
      "Mars is a cold desert world with polar ice, ancient river valleys, and the tallest volcano in the Solar System. Two tiny moons, Phobos and Deimos, orbit nearby.",
    facts: [
      fact("Distance", "1.52 AU"),
      fact("Diameter", "6,779 km"),
      fact("Moons", "Phobos, Deimos"),
      fact("Day", "24.6 hours"),
    ],
    accent: "rose",
  }),

  Phobos: entry({
    name: "Phobos",
    type: "Moon",
    subtitle: "Inner moon of Mars",
    distance: "~6,000 km from Mars",
    summary:
      "Phobos is a small, irregular moon spiraling slowly inward. Stickney crater dominates its surface; it may be a captured asteroid or leftover debris from a giant impact.",
    facts: [
      fact("Mean diameter", "~22 km"),
      fact("Orbital period", "7.7 hours"),
      fact("Parent", "Mars"),
    ],
    accent: "rose",
  }),

  Deimos: entry({
    name: "Deimos",
    type: "Moon",
    subtitle: "Outer moon of Mars",
    distance: "~23,500 km from Mars",
    summary:
      "Deimos is the smaller, more distant Martian moon — a dark, potato-shaped body that crawls across the Martian sky compared with racing Phobos.",
    facts: [
      fact("Mean diameter", "~12 km"),
      fact("Orbital period", "30.3 hours"),
      fact("Parent", "Mars"),
    ],
    accent: "rose",
  }),

  Jupiter: entry({
    name: "Jupiter",
    type: "Planet",
    subtitle: "Largest planet in the Solar System",
    distance: "5.2 AU from the Sun",
    summary:
      "Jupiter is a hydrogen-helium giant with a centuries-old Great Red Spot and a fierce radiation environment. Its Galilean moons are worlds in their own right.",
    facts: [
      fact("Distance", "5.2 AU"),
      fact("Diameter", "139,820 km"),
      fact("Moons", "95+ known"),
      fact("Day", "~10 hours"),
    ],
    accent: "amber",
  }),

  Io: entry({
    name: "Io",
    type: "Moon",
    subtitle: "Most volcanic world known",
    distance: "Galilean moon of Jupiter",
    summary:
      "Io is endlessly resurfaced by hundreds of volcanoes, driven by tidal heating as it orbits Jupiter. Its yellow-orange crust is sulfur and silicate lava.",
    facts: [
      fact("Diameter", "3,643 km"),
      fact("Orbital period", "1.77 days"),
      fact("Parent", "Jupiter"),
    ],
    accent: "amber",
  }),

  Europa: entry({
    name: "Europa",
    type: "Moon",
    subtitle: "Icy ocean world",
    distance: "Galilean moon of Jupiter",
    summary:
      "Europa hides a global saltwater ocean beneath a cracked ice shell. Tidal flexing keeps that ocean liquid, making it a prime target in the search for life.",
    facts: [
      fact("Diameter", "3,122 km"),
      fact("Orbital period", "3.55 days"),
      fact("Parent", "Jupiter"),
    ],
    accent: "sky",
  }),

  Ganymede: entry({
    name: "Ganymede",
    type: "Moon",
    subtitle: "Largest moon in the Solar System",
    distance: "Galilean moon of Jupiter",
    summary:
      "Ganymede is bigger than Mercury and the only moon with its own magnetic field. An ice-rock interior likely holds a deep subsurface ocean.",
    facts: [
      fact("Diameter", "5,268 km"),
      fact("Orbital period", "7.15 days"),
      fact("Parent", "Jupiter"),
    ],
    accent: "stone",
  }),

  Callisto: entry({
    name: "Callisto",
    type: "Moon",
    subtitle: "Most heavily cratered Galilean moon",
    distance: "Galilean moon of Jupiter",
    summary:
      "Callisto’s ancient, cratered ice surface has barely been resurfaced. It orbits beyond Jupiter’s worst radiation, a quiet outer Galilean world.",
    facts: [
      fact("Diameter", "4,821 km"),
      fact("Orbital period", "16.7 days"),
      fact("Parent", "Jupiter"),
    ],
    accent: "stone",
  }),

  Amalthea: entry({
    name: "Amalthea",
    type: "Moon",
    subtitle: "Inner irregular moon of Jupiter",
    distance: "Inside Io’s orbit",
    summary:
      "Amalthea is a small, reddish inner moon discovered in 1892. It orbits inside the Galilean group and contributes dust to Jupiter’s faint rings.",
    facts: [
      fact("Mean size", "~167 km"),
      fact("Discovery", "1892"),
      fact("Parent", "Jupiter"),
    ],
    accent: "red",
  }),

  Thebe: entry({
    name: "Thebe",
    type: "Moon",
    subtitle: "Inner moon of Jupiter",
    distance: "Just outside Amalthea",
    summary:
      "Thebe is an inner Jovian moon that feeds the planet’s gossamer ring. Its irregular shape and dark surface were imaged by Galileo.",
    facts: [
      fact("Mean size", "~99 km"),
      fact("Discovery", "1979 (Voyager 1)"),
      fact("Parent", "Jupiter"),
    ],
    accent: "red",
  }),

  Himalia: entry({
    name: "Himalia",
    type: "Moon",
    subtitle: "Largest irregular moon of Jupiter",
    distance: "Distant prograde swarm",
    summary:
      "Himalia leads a family of irregular outer moons on inclined orbits — likely captured asteroids rather than native satellites.",
    facts: [
      fact("Mean diameter", "~140 km"),
      fact("Discovery", "1904"),
      fact("Parent", "Jupiter"),
    ],
    accent: "amber",
  }),

  Elara: entry({
    name: "Elara",
    type: "Moon",
    subtitle: "Irregular outer moon of Jupiter",
    distance: "Himalia group",
    summary:
      "Elara shares Himalia’s distant, inclined orbit. It is a dark, captured body rather than a round icy moon.",
    facts: [
      fact("Mean diameter", "~80 km"),
      fact("Discovery", "1905"),
      fact("Parent", "Jupiter"),
    ],
    accent: "amber",
  }),

  Pasiphae: entry({
    name: "Pasiphae",
    type: "Moon",
    subtitle: "Retrograde irregular moon",
    distance: "Distant outer swarm",
    summary:
      "Pasiphae orbits Jupiter backwards relative to the planet’s spin — a hallmark of a captured object in the outer irregular swarm.",
    facts: [
      fact("Mean diameter", "~58 km"),
      fact("Orbit", "Retrograde"),
      fact("Parent", "Jupiter"),
    ],
    accent: "amber",
  }),

  Saturn: entry({
    name: "Saturn",
    type: "Planet",
    subtitle: "Ringed gas giant",
    distance: "9.54 AU from the Sun",
    summary:
      "Saturn is famous for its icy ring system and a family of moons that includes Titan and geyser-lit Enceladus. It is the least dense planet — it would float in water.",
    facts: [
      fact("Distance", "9.54 AU"),
      fact("Diameter", "116,460 km"),
      fact("Moons", "140+ known"),
      fact("Rings", "Ice and dust"),
    ],
    accent: "amber",
  }),

  Titan: entry({
    name: "Titan",
    type: "Moon",
    subtitle: "Only moon with a thick atmosphere",
    distance: "Moon of Saturn",
    summary:
      "Titan has a nitrogen atmosphere, methane lakes, and a hidden water ocean. Huygens landed there in 2005; Dragonfly will fly its dunes next decade.",
    facts: [
      fact("Diameter", "5,149 km"),
      fact("Atmosphere", "Nitrogen + methane"),
      fact("Parent", "Saturn"),
    ],
    accent: "amber",
  }),

  Rhea: entry({
    name: "Rhea",
    type: "Moon",
    subtitle: "Second-largest moon of Saturn",
    distance: "Moon of Saturn",
    summary:
      "Rhea is an icy, heavily cratered satellite that may host a tenuous oxygen-carbon dioxide exosphere.",
    facts: [
      fact("Diameter", "1,528 km"),
      fact("Parent", "Saturn"),
    ],
    accent: "stone",
  }),

  Dione: entry({
    name: "Dione",
    type: "Moon",
    subtitle: "Icy moon of Saturn",
    distance: "Moon of Saturn",
    summary:
      "Dione shows bright ice cliffs (chasmata) and a wispy trailing hemisphere, evidence of past tectonic stretching.",
    facts: [
      fact("Diameter", "1,123 km"),
      fact("Parent", "Saturn"),
    ],
    accent: "stone",
  }),

  Tethys: entry({
    name: "Tethys",
    type: "Moon",
    subtitle: "Icy moon with a giant canyon",
    distance: "Moon of Saturn",
    summary:
      "Tethys is almost pure water ice. Ithaca Chasma, a vast canyon, wraps much of the moon, and Odysseus crater dominates one hemisphere.",
    facts: [
      fact("Diameter", "1,062 km"),
      fact("Parent", "Saturn"),
    ],
    accent: "stone",
  }),

  Enceladus: entry({
    name: "Enceladus",
    type: "Moon",
    subtitle: "Geyser moon of Saturn",
    distance: "Moon of Saturn",
    summary:
      "Enceladus sprays icy plumes from a south-polar ocean into space, feeding Saturn’s E ring. Those plumes make it a top astrobiology target.",
    facts: [
      fact("Diameter", "504 km"),
      fact("Ocean", "Global, under ice"),
      fact("Parent", "Saturn"),
    ],
    accent: "sky",
  }),

  Mimas: entry({
    name: "Mimas",
    type: "Moon",
    subtitle: "Death Star moon",
    distance: "Moon of Saturn",
    summary:
      "Mimas is dominated by Herschel crater, so large the impact nearly shattered the moon. It helps shepherd Saturn’s rings.",
    facts: [
      fact("Diameter", "396 km"),
      fact("Parent", "Saturn"),
    ],
    accent: "stone",
  }),

  Iapetus: entry({
    name: "Iapetus",
    type: "Moon",
    subtitle: "Two-toned outer moon",
    distance: "Moon of Saturn",
    summary:
      "Iapetus is famous for a pitch-black leading hemisphere and bright ice on the trailing side, plus an equatorial ridge like a walnut seam.",
    facts: [
      fact("Diameter", "1,469 km"),
      fact("Parent", "Saturn"),
    ],
    accent: "stone",
  }),

  Uranus: entry({
    name: "Uranus",
    type: "Planet",
    subtitle: "Ice giant on its side",
    distance: "19.2 AU from the Sun",
    summary:
      "Uranus rolls around the Sun on its side, likely tipped by an ancient collision. Methane in the atmosphere gives it a pale cyan color.",
    facts: [
      fact("Distance", "19.2 AU"),
      fact("Diameter", "50,724 km"),
      fact("Axial tilt", "98°"),
      fact("Moons", "Miranda, Ariel, Umbriel, Titania, Oberon…"),
    ],
    accent: "cyan",
  }),

  Miranda: entry({
    name: "Miranda",
    type: "Moon",
    subtitle: "Patchwork moon of Uranus",
    distance: "Moon of Uranus",
    summary:
      "Miranda looks assembled from mismatched terrain — giant canyons and coronae that hint at a violent, partially melted past.",
    facts: [
      fact("Diameter", "472 km"),
      fact("Parent", "Uranus"),
    ],
    accent: "cyan",
  }),

  Ariel: entry({
    name: "Ariel",
    type: "Moon",
    subtitle: "Bright icy moon of Uranus",
    distance: "Moon of Uranus",
    summary:
      "Ariel’s relatively young, grooved surface suggests past geologic activity and possible cryovolcanism.",
    facts: [
      fact("Diameter", "1,158 km"),
      fact("Parent", "Uranus"),
    ],
    accent: "cyan",
  }),

  Umbriel: entry({
    name: "Umbriel",
    type: "Moon",
    subtitle: "Dark moon of Uranus",
    distance: "Moon of Uranus",
    summary:
      "Umbriel is the darkest of Uranus’s major moons, an ancient cratered ice body with a mysterious bright ring on its floor (Wunda).",
    facts: [
      fact("Diameter", "1,169 km"),
      fact("Parent", "Uranus"),
    ],
    accent: "cyan",
  }),

  Titania: entry({
    name: "Titania",
    type: "Moon",
    subtitle: "Largest moon of Uranus",
    distance: "Moon of Uranus",
    summary:
      "Titania shows canyons and fault scarps from an expanding icy interior. It may still hide a thin subsurface ocean.",
    facts: [
      fact("Diameter", "1,578 km"),
      fact("Parent", "Uranus"),
    ],
    accent: "cyan",
  }),

  Oberon: entry({
    name: "Oberon",
    type: "Moon",
    subtitle: "Outermost major moon of Uranus",
    distance: "Moon of Uranus",
    summary:
      "Oberon is a dark, cratered outer moon with hints of past cryovolcanic flows across its icy crust.",
    facts: [
      fact("Diameter", "1,523 km"),
      fact("Parent", "Uranus"),
    ],
    accent: "cyan",
  }),

  Neptune: entry({
    name: "Neptune",
    type: "Planet",
    subtitle: "Windiest ice giant",
    distance: "30.06 AU from the Sun",
    summary:
      "Neptune is a deep-blue ice giant with the fastest winds in the Solar System. Voyager 2 remains the only spacecraft to have visited.",
    facts: [
      fact("Distance", "30.06 AU"),
      fact("Diameter", "49,244 km"),
      fact("Winds", "Up to ~2,000 km/h"),
      fact("Visit", "Voyager 2, 1989"),
    ],
    accent: "blue",
  }),

  Proteus: entry({
    name: "Proteus",
    type: "Moon",
    subtitle: "Largest inner moon of Neptune",
    distance: "Moon of Neptune",
    summary:
      "Proteus is a dark, irregular moon just shy of becoming spherical. It was found in Voyager 2 images in 1989.",
    facts: [
      fact("Mean diameter", "~420 km"),
      fact("Discovery", "1989"),
      fact("Parent", "Neptune"),
    ],
    accent: "blue",
  }),

  Triton: entry({
    name: "Triton",
    type: "Moon",
    subtitle: "Captured ice world",
    distance: "Moon of Neptune",
    summary:
      "Triton orbits backwards — almost certainly a captured Kuiper Belt object. Nitrogen geysers erupt from its frozen surface.",
    facts: [
      fact("Diameter", "2,707 km"),
      fact("Orbit", "Retrograde"),
      fact("Parent", "Neptune"),
    ],
    accent: "pink",
  }),

  Pluto: entry({
    name: "Pluto",
    type: "Dwarf planet",
    subtitle: "Heart-marked world of the Kuiper Belt",
    distance: "≈39.5 AU from the Sun",
    summary:
      "Pluto revealed mountains of water ice and a nitrogen heart (Sputnik Planitia) when New Horizons flew by in 2015. It remains the icon of the Kuiper Belt.",
    facts: [
      fact("Distance", "≈39.5 AU"),
      fact("Diameter", "2,377 km"),
      fact("Flyby", "New Horizons, 2015"),
    ],
    accent: "stone",
  }),

  Haumea: entry({
    name: "Haumea",
    type: "Dwarf planet",
    subtitle: "Elongated, fast-spinning world",
    distance: "≈43 AU from the Sun",
    summary:
      "Haumea spins once every four hours, stretching into an ellipsoid, and is coated in water ice. It has a faint ring and two moons.",
    facts: [
      fact("Distance", "≈43 AU"),
      fact("Rotation", "~3.9 hours"),
      fact("Shape", "Elongated ellipsoid"),
    ],
    accent: "stone",
  }),

  Makemake: entry({
    name: "Makemake",
    type: "Dwarf planet",
    subtitle: "Bright Kuiper Belt object",
    distance: "≈45.8 AU from the Sun",
    summary:
      "Makemake is a reddish, methane-ice dwarf planet, one of the brightest objects in the classical Kuiper Belt.",
    facts: [
      fact("Distance", "≈45.8 AU"),
      fact("Diameter", "~1,430 km"),
    ],
    accent: "red",
  }),

  Eris: entry({
    name: "Eris",
    type: "Dwarf planet",
    subtitle: "Massive scattered-disk world",
    distance: "≈67.7 AU from the Sun",
    summary:
      "Eris is slightly smaller than Pluto but more massive. Its discovery helped reclassify Pluto and define the dwarf-planet category.",
    facts: [
      fact("Distance", "≈67.7 AU"),
      fact("Moon", "Dysnomia"),
      fact("Discovery", "2005"),
    ],
    accent: "white",
  }),

  Ceres: entry({
    name: "Ceres",
    type: "Dwarf planet",
    subtitle: "Queen of the asteroid belt",
    distance: "≈2.77 AU from the Sun",
    summary:
      "Ceres is the largest object in the asteroid belt and the only dwarf planet in the inner Solar System. Dawn found bright salt deposits in Occator crater.",
    facts: [
      fact("Distance", "≈2.77 AU"),
      fact("Diameter", "940 km"),
      fact("Visited", "Dawn, 2015–2018"),
    ],
    accent: "stone",
  }),

  "Asteroid Belt": entry({
    name: "Asteroid Belt",
    type: "Region",
    subtitle: "Rocky debris between Mars and Jupiter",
    distance: "~2–3.5 AU from the Sun",
    summary:
      "The asteroid belt is a sparse swarm of leftover planetesimals. Ceres sits among them; most mass is in a few large bodies, not a dense field of rocks.",
    facts: [
      fact("Distance", "~2–3.5 AU"),
      fact("Largest body", "Ceres"),
      fact("Origin", "Unaccreted planetesimals"),
    ],
    accent: "stone",
  }),

  "Kuiper Belt": entry({
    name: "Kuiper Belt",
    type: "Region",
    subtitle: "Icy debris beyond Neptune",
    distance: "~30–50 AU from the Sun",
    summary:
      "The Kuiper Belt is a vast reservoir of frozen worlds including Pluto, Haumea, and Makemake — leftovers from the Solar System’s outer disk.",
    facts: [
      fact("Distance", "~30–50 AU"),
      fact("Notable members", "Pluto, Haumea, Makemake"),
    ],
    accent: "sky",
  }),

  "Voyager 1": entry({
    name: "Voyager 1",
    type: "Spacecraft",
    subtitle: "Farthest human-made object",
    distance: "Interstellar space (launched 1977)",
    summary:
      "Voyager 1 flew past Jupiter and Saturn, then crossed the heliopause into interstellar space. It still phones home from beyond the Sun’s plasma bubble, carrying the Golden Record.",
    facts: [
      fact("Launch", "5 September 1977"),
      fact("Jupiter flyby", "1979"),
      fact("Saturn flyby", "1980"),
      fact("Interstellar", "2012"),
    ],
    accent: "sky",
  }),

  "New Horizons": entry({
    name: "New Horizons",
    type: "Spacecraft",
    subtitle: "Pluto and Kuiper Belt explorer",
    distance: "Kuiper Belt probe (launched 2006)",
    summary:
      "New Horizons raced past Pluto in 2015, revealing a living icy world, then visited Arrokoth in 2019. It continues to survey the Kuiper Belt.",
    facts: [
      fact("Launch", "19 January 2006"),
      fact("Pluto flyby", "14 July 2015"),
      fact("Arrokoth", "1 January 2019"),
    ],
    accent: "blue",
  }),

  "Sirius A": entry({
    name: "Sirius A",
    type: "Star",
    subtitle: "Brightest star in Earth’s night sky",
    distance: "~8.6 light-years from Earth",
    summary:
      "Sirius A is an A-type main-sequence star, twice the Sun’s mass and more than 20× as luminous. It is the primary of the Dog Star system.",
    facts: [
      fact("Distance", "~8.6 ly"),
      fact("Spectral type", "A1V"),
      fact("Companion", "Sirius B"),
    ],
    accent: "sky",
  }),

  "Sirius B": entry({
    name: "Sirius B",
    type: "White dwarf",
    subtitle: "Pup of the Dog Star",
    distance: "Orbits Sirius A ~50-year period",
    summary:
      "Sirius B is a dense white dwarf, the remnant of a star that once outshone Sirius A. Earth-sized but Sun-mass, it orbits A every ~50 years.",
    facts: [
      fact("Type", "DA white dwarf"),
      fact("Orbital period", "~50 years"),
      fact("Parent system", "Sirius"),
    ],
    accent: "white",
  }),

  "Rigil Kentaurus": entry({
    name: "Rigil Kentaurus",
    type: "Star",
    subtitle: "Alpha Centauri A",
    distance: "~4.37 light-years from Earth",
    summary:
      "Rigil Kentaurus is a Sun-like G2 star, the brighter member of the nearest star system to the Sun. It forms a close binary with Toliman.",
    facts: [
      fact("Distance", "~4.37 ly"),
      fact("Spectral type", "G2V"),
      fact("Also known as", "Alpha Centauri A"),
    ],
    accent: "yellow",
  }),

  Toliman: entry({
    name: "Toliman",
    type: "Star",
    subtitle: "Alpha Centauri B",
    distance: "Companion of Rigil Kentaurus",
    summary:
      "Toliman is a slightly cooler K-type star locked in a decades-long dance with Alpha Centauri A. Together they are the closest Sun-like pair.",
    facts: [
      fact("Spectral type", "K1V"),
      fact("Also known as", "Alpha Centauri B"),
      fact("System distance", "~4.37 ly"),
    ],
    accent: "orange",
  }),

  "Proxima Centauri": entry({
    name: "Proxima Centauri",
    type: "Star",
    subtitle: "Closest known star to the Sun",
    distance: "~4.24 light-years from Earth",
    summary:
      "Proxima is a dim red dwarf, gravitationally bound to Alpha Centauri AB. It hosts at least one Earth-size planet in its habitable zone: Proxima b.",
    facts: [
      fact("Distance", "~4.24 ly"),
      fact("Spectral type", "M5.5V"),
      fact("Planet", "Proxima b"),
    ],
    accent: "red",
  }),

  Betelgeuse: entry({
    name: "Betelgeuse",
    type: "Star",
    subtitle: "Red supergiant in Orion",
    distance: "~500–700 light-years (approx.)",
    summary:
      "Betelgeuse is a bloated red supergiant nearing the end of its life. It will someday explode as a supernova, briefly outshining the Moon.",
    facts: [
      fact("Distance", "~500–700 ly"),
      fact("Type", "M1–M2 red supergiant"),
      fact("Constellation", "Orion"),
    ],
    accent: "rose",
  }),

  Naos: entry({
    name: "Naos",
    type: "Star",
    subtitle: "Zeta Puppis — blue supergiant",
    distance: "~1,000+ light-years (approx.)",
    summary:
      "Naos is a rare O-type supergiant, one of the hottest, most luminous nearby stars, blasting a fierce stellar wind across Puppis.",
    facts: [
      fact("Distance", "~1,080 ly (approx.)"),
      fact("Spectral type", "O4If"),
      fact("Constellation", "Puppis"),
    ],
    accent: "cyan",
  }),

  "Antares A": entry({
    name: "Antares A",
    type: "Star",
    subtitle: "Alpha Scorpii A — red supergiant",
    distance: "~550 light-years from Earth (approx.)",
    summary:
      "Antares A is a red supergiant rivaling Betelgeuse, the heart of Scorpius. It vastly outshines its hot blue companion.",
    facts: [
      fact("Distance", "~550 ly"),
      fact("Type", "Red supergiant"),
      fact("Constellation", "Scorpius"),
    ],
    accent: "red",
  }),

  "Antares B": entry({
    name: "Antares B",
    type: "Star",
    subtitle: "Alpha Scorpii B — hot companion",
    distance: "~550 light-years from Earth (approx.)",
    summary:
      "Antares B is a blue-white main-sequence star in a wide orbit around the red supergiant — often lost in A’s glare from Earth.",
    facts: [
      fact("Distance", "~550 ly"),
      fact("Type", "B-type companion"),
      fact("System", "Antares (α Sco)"),
    ],
    accent: "sky",
  }),

  "Capella Aa": entry({
    name: "Capella Aa",
    type: "Star",
    subtitle: "Bright giant of the Capella pair",
    distance: "~43 light-years from Earth (approx.)",
    summary:
      "Capella Aa is an orange-yellow giant, one half of a tight spectroscopic binary that together make the sixth-brightest star in the night sky.",
    facts: [
      fact("Distance", "~43 ly"),
      fact("Type", "G-type giant"),
      fact("System", "Capella (α Aur)"),
    ],
    accent: "amber",
  }),

  "Capella Ab": entry({
    name: "Capella Ab",
    type: "Star",
    subtitle: "Companion giant of Capella Aa",
    distance: "~43 light-years from Earth (approx.)",
    summary:
      "Capella Ab is the second bright giant in the close pair. The two orbit in about 100 days, unresolved to the naked eye.",
    facts: [
      fact("Distance", "~43 ly"),
      fact("Type", "G-type giant"),
      fact("Orbit with Aa", "~104 days"),
    ],
    accent: "amber",
  }),

  "Capella H": entry({
    name: "Capella H",
    type: "Star",
    subtitle: "Red dwarf in the wide Capella system",
    distance: "~43 light-years from Earth (approx.)",
    summary:
      "Capella H is a faint red dwarf far from the bright giants, paired with Capella L as a wide, dim companion binary.",
    facts: [
      fact("Distance", "~43 ly"),
      fact("Type", "Red dwarf"),
      fact("Pair", "With Capella L"),
    ],
    accent: "red",
  }),

  "Capella L": entry({
    name: "Capella L",
    type: "Star",
    subtitle: "Red dwarf companion of Capella H",
    distance: "~43 light-years from Earth (approx.)",
    summary:
      "Capella L completes the distant red-dwarf pair that orbits the famous Capella giants at a wide separation.",
    facts: [
      fact("Distance", "~43 ly"),
      fact("Type", "Red dwarf"),
      fact("Pair", "With Capella H"),
    ],
    accent: "red",
  }),

  "Castor Aa": entry({
    name: "Castor Aa",
    type: "Star",
    subtitle: "Bright component of Castor A",
    distance: "~51.6 light-years from Earth (approx.)",
    summary:
      "Castor Aa is the brighter star of the Aa–Ab close binary. Castor A and Castor B themselves form a wider visual pair — part of a sextuple system.",
    facts: [
      fact("Distance", "~51.6 ly"),
      fact("Role", "Castor A primary"),
      fact("Constellation", "Gemini"),
    ],
    accent: "blue",
  }),

  "Castor Ab": entry({
    name: "Castor Ab",
    type: "Star",
    subtitle: "Close companion in Castor A",
    distance: "~51.6 light-years from Earth (approx.)",
    summary:
      "Castor Ab orbits Aa in a tight spectroscopic binary, unresolved in amateur telescopes but revealed by spectra.",
    facts: [
      fact("Distance", "~51.6 ly"),
      fact("Role", "Castor A companion"),
    ],
    accent: "blue",
  }),

  "Castor Ba": entry({
    name: "Castor Ba",
    type: "Star",
    subtitle: "Bright component of Castor B",
    distance: "~51.6 light-years from Earth (approx.)",
    summary:
      "Castor Ba is the primary of the second close pair. Castor B is the visual companion of Castor A in the famous Gemini double.",
    facts: [
      fact("Distance", "~51.6 ly"),
      fact("Role", "Castor B primary"),
    ],
    accent: "blue",
  }),

  "Castor Bb": entry({
    name: "Castor Bb",
    type: "Star",
    subtitle: "Close companion in Castor B",
    distance: "~51.6 light-years from Earth (approx.)",
    summary:
      "Castor Bb completes the Ba–Bb spectroscopic binary that makes up Castor B.",
    facts: [
      fact("Distance", "~51.6 ly"),
      fact("Role", "Castor B companion"),
    ],
    accent: "blue",
  }),

  "YY Gem A (Ca)": entry({
    name: "YY Gem A (Ca)",
    type: "Star",
    subtitle: "Red dwarf in Castor C",
    distance: "~51.6 light-years from Earth (approx.)",
    summary:
      "YY Gem A is one half of Castor C, an eclipsing red-dwarf binary far from the bright AB pair but still bound to the Castor family.",
    facts: [
      fact("Distance", "~51.6 ly"),
      fact("Type", "Red dwarf"),
      fact("System", "Castor C / YY Gem"),
    ],
    accent: "red",
  }),

  "YY Gem B (Cb)": entry({
    name: "YY Gem B (Cb)",
    type: "Star",
    subtitle: "Second red dwarf of Castor C",
    distance: "~51.6 light-years from Earth (approx.)",
    summary:
      "YY Gem B eclipses its twin, making YY Gem a classic laboratory for red-dwarf masses and radii.",
    facts: [
      fact("Distance", "~51.6 ly"),
      fact("Type", "Red dwarf"),
      fact("System", "Castor C / YY Gem"),
    ],
    accent: "red",
  }),

  "Sagittarius A*": entry({
    name: "Sagittarius A*",
    type: "Black hole",
    subtitle: "Supermassive black hole at the Galactic Center",
    distance: "~26,000 light-years from Earth",
    summary:
      "Sagittarius A* is a four-million-solar-mass black hole sitting in the Milky Way’s core. The Event Horizon Telescope imaged its shadow in 2022.",
    facts: [
      fact("Distance", "~26,000 ly"),
      fact("Mass", "~4 million Suns"),
      fact("Imaged", "EHT, 2022"),
    ],
    accent: "purple",
  }),

  S2: entry({
    name: "S2",
    type: "Star",
    subtitle: "Close-orbit S-star",
    distance: "Orbits Sagittarius A*",
    summary:
      "S2 plunges past Sagittarius A* every 16 years, a test particle for general relativity in the Galactic Center.",
    facts: [
      fact("Orbital period", "~16 years"),
      fact("Parent", "Sagittarius A*"),
    ],
    accent: "purple",
  }),

  "S0-102": entry({
    name: "S0-102",
    type: "Star",
    subtitle: "Short-period S-star",
    distance: "Orbits Sagittarius A*",
    summary:
      "S0-102 is one of the fastest-known S-stars, whipping around the supermassive black hole on a tighter, shorter path than S2.",
    facts: [
      fact("Orbital period", "~11.5 years"),
      fact("Parent", "Sagittarius A*"),
    ],
    accent: "purple",
  }),

  S38: entry({
    name: "S38",
    type: "Star",
    subtitle: "Inner-cluster S-star",
    distance: "Orbits Sagittarius A*",
    summary:
      "S38 is a member of the S-star cluster packed around the Galactic Center, tracing the gravity well of Sagittarius A*.",
    facts: [
      fact("Region", "Galactic Center"),
      fact("Parent", "Sagittarius A*"),
    ],
    accent: "purple",
  }),

  S62: entry({
    name: "S62",
    type: "Star",
    subtitle: "Inner-cluster S-star",
    distance: "Orbits Sagittarius A*",
    summary:
      "S62 belongs to the same crowded S-star family, on a close orbit through the extreme environment around the black hole.",
    facts: [
      fact("Region", "Galactic Center"),
      fact("Parent", "Sagittarius A*"),
    ],
    accent: "purple",
  }),

  "Kepler-22": entry({
    name: "Kepler-22",
    type: "Star",
    subtitle: "Sun-like host of Kepler-22b",
    distance: "~600 light-years (approx.)",
    summary:
      "Kepler-22 is a G-type star a little smaller than the Sun, made famous by the habitable-zone world Kepler-22b.",
    facts: [
      fact("Distance", "~600 ly"),
      fact("Spectral type", "G5"),
      fact("Planet", "Kepler-22b"),
    ],
    accent: "emerald",
  }),

  "Kepler-22b": entry({
    name: "Kepler-22b",
    type: "Exoplanet",
    subtitle: "First Kepler habitable-zone transiting planet",
    distance: "~600 light-years (approx.)",
    summary:
      "Kepler-22b is about 2.4 Earth radii and orbits in its star’s habitable zone. Whether it is a rocky super-Earth or a mini-Neptune is still open.",
    facts: [
      fact("Radius", "~2.4 Earths"),
      fact("Orbit", "~290 days"),
      fact("Zone", "Habitable (stellar)"),
    ],
    accent: "emerald",
  }),

  Vega: entry({
    name: "Vega",
    type: "Star",
    subtitle: "Alpha Lyrae — once the northern pole star",
    distance: "~25 light-years from Earth (approx.)",
    summary:
      "Vega is a nearby A-type star, a spectral standard, and the former/future north star as Earth’s axis precesses. A debris disk hints at a young planetary system.",
    facts: [
      fact("Distance", "~25 ly"),
      fact("Spectral type", "A0V"),
      fact("Constellation", "Lyra"),
    ],
    accent: "indigo",
  }),
};

export function getObjectInfo(name) {
  if (!name) return null;
  return (
    OBJECT_CATALOG[name] ??
    entry({
      name,
      type: "Celestial body",
      subtitle: "Explorer catalog",
      distance: "Distance data not catalogued",
      summary: `${name} is a destination in this explorer. Focus to inspect it in 3D; detailed facts for this object are not in the catalog yet.`,
      facts: [],
      accent: "white",
    })
  );
}
