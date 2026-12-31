/**
 * Hypothesis Heroes — 7 NGSS / GED Science / ACT Science Reasoning Worlds (Ages 11-18)
 */

function makeQuips(name, extra) {
  return [
    ...extra,
    "I like hamburgers—especially when I test how fast they cool on a line graph!",
    `EUREKA! ${name} scrambled the lab notebook!`,
    "Hehehe! Which variable is independent and which is dependent?!",
    "Wait up! Can you read this Punnett square before I catch you?!",
    "Hold still! My pH meter is bubbling over!",
    "Need a lab tip? Tap the Hint Scroll anytime!",
    "Bet you can't beat these ACT/GED Science puzzles!"
  ];
}

function makeDefeatQuips(name) {
  return [
    `Brilliant data analysis! You out-researched ${name}!`,
    "Hmph! My hypothesis was falsified—you're ready for GED & ACT Science!",
    "No fair! You read every chart and Punnett square like a pro!",
    `${name} is nominating you for the Science Hall of Fame!`
  ];
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const SVG_TEMP_GRAPH = `<svg viewBox="0 0 220 120" width="220" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <line x1="34" y1="15" x2="34" y2="95" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="34" y1="95" x2="205" y2="95" stroke="#1b2a4a" stroke-width="2"/>
  <polyline points="42,85 92,65 142,45 192,25" fill="none" stroke="#2563eb" stroke-width="3"/>
  <circle cx="42" cy="85" r="4" fill="#ef4444"/><circle cx="92" cy="65" r="4" fill="#ef4444"/>
  <circle cx="142" cy="45" r="4" fill="#ef4444"/><circle cx="192" cy="25" r="4" fill="#ef4444"/>
  <text x="115" y="112" text-anchor="middle" font-size="10" font-family="monospace">Temp: 10°C → 40°C</text>
  <text x="16" y="55" font-size="9" font-family="monospace" transform="rotate(-90 16,55)">Dissolved (g)</text>
</svg>`;

const SVG_PUNNETT = `<svg viewBox="0 0 180 120" width="180" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="75" y="22" font-size="14" font-weight="bold" font-family="monospace">B</text>
  <text x="125" y="22" font-size="14" font-weight="bold" font-family="monospace">b</text>
  <text x="32" y="56" font-size="14" font-weight="bold" font-family="monospace">B</text>
  <text x="32" y="96" font-size="14" font-weight="bold" font-family="monospace">b</text>
  <rect x="52" y="30" width="50" height="40" fill="#dbeafe" stroke="#1b2a4a" stroke-width="2"/>
  <rect x="102" y="30" width="50" height="40" fill="#dbeafe" stroke="#1b2a4a" stroke-width="2"/>
  <rect x="52" y="70" width="50" height="40" fill="#dbeafe" stroke="#1b2a4a" stroke-width="2"/>
  <rect x="102" y="70" width="50" height="40" fill="#fef3c7" stroke="#1b2a4a" stroke-width="2"/>
  <text x="77" y="55" text-anchor="middle" font-size="14" font-family="monospace">BB</text>
  <text x="127" y="55" text-anchor="middle" font-size="14" font-family="monospace">Bb</text>
  <text x="77" y="95" text-anchor="middle" font-size="14" font-family="monospace">Bb</text>
  <text x="127" y="95" text-anchor="middle" font-size="14" font-weight="bold" font-family="monospace" fill="#dc2626">bb</text>
</svg>`;

const BANKS = {
  experiment: [
    { prompt: "A student tests how fertilizer amount affects tomato height. What is the INDEPENDENT variable?", answer: "Amount of fertilizer added", wrong: ["Height of the tomato plant", "Type of pot used", "Amount of sunlight"], hint: "Independent = what the scientist intentionally changes!" },
    { prompt: "A student tests how fertilizer amount affects tomato plant height. What is the DEPENDENT variable?", answer: "Height of the tomato plant", wrong: ["Amount of fertilizer", "Brand of ruler", "Color of watering can"], hint: "Dependent = the outcome you MEASURE!" },
    { prompt: "Why does every fair experiment need a CONTROL group (e.g., plants with NO fertilizer)?", answer: "As a baseline to compare whether the fertilizer actually made a difference", wrong: ["To save money on supplies", "To make the chart prettier", "Because plants hate fertilizer"], hint: "Without a baseline, you can't prove what caused the change!" }
  ],
  graphs: [
    { prompt: "Based on the solubility graph, as water temperature INCREASES, dissolved sugar:", svg: SVG_TEMP_GRAPH, answer: "Increases steadily (direct relationship)", wrong: ["Decreases to zero", "Stays completely flat", "Drops then spikes"], hint: "Follow the blue line from left to right—it climbs steadily upward!" },
    { prompt: "Table: At 2 min = 10 cm, 4 min = 20 cm, 6 min = 30 cm. Predict the value at 5 minutes:", answer: "25 cm", wrong: ["15 cm", "35 cm", "50 cm"], hint: "5 minutes is halfway between 4 min (20) and 6 min (30)!" },
    { prompt: "On a line graph, if a car's distance line becomes completely FLAT (horizontal), the car is:", answer: "Stopped (not moving)", wrong: ["Accelerating fast", "Moving backward", "Flying"], hint: "Flat distance over time means distance isn't changing = speed 0!" }
  ],
  genetics: [
    { prompt: "In this Bb × Bb Punnett square, what percent of offspring have the recessive trait (bb)?", svg: SVG_PUNNETT, answer: "25% (1 out of 4)", wrong: ["50% (2 out of 4)", "75% (3 out of 4)", "100%"], hint: "Count the yellow 'bb' box: 1 out of 4 boxes = 25%!" },
    { prompt: "In DNA base pairing, Adenine (A) always pairs with Thymine (T), and Cytosine (C) pairs with:", answer: "Guanine (G)", wrong: ["Adenine (A)", "Thymine (T)", "Uracil (U)"], hint: "Easy rhyme: A-T (Apples in the Tree), C-G (Cars in the Garage)!" },
    { prompt: "Which cell organelle converts glucose into usable energy (ATP) and is called the 'powerhouse'?", answer: "Mitochondria", wrong: ["Cell wall", "Vacuole", "Ribosome"], hint: "Cellular respiration happens inside the mitochondria!" }
  ],
  chemistry: [
    { prompt: "On the pH scale (0–14), pure water is neutral (7). Lemon juice has pH 2, so it is a strong:", answer: "Acid", wrong: ["Base", "Neutral salt", "Noble gas"], hint: "pH < 7 = Acid; pH 7 = Neutral; pH > 7 = Base!" },
    { prompt: "Balance the water reaction:  ___ H₂ + O₂ → 2 H₂O", answer: "2", wrong: ["1", "3", "4"], hint: "The right side has 2×2 = 4 Hydrogen atoms, so put 2 in front of H₂!" },
    { prompt: "Which subatomic particle carries a POSITIVE (+) charge inside an atom's nucleus?", answer: "Proton", wrong: ["Electron", "Neutron", "Photon"], hint: "P for Positive = Proton! (Neutron = Neutral, Electron = Negative)" }
  ],
  physics: [
    { prompt: "Newton's 2nd Law (F = m × a): What force is needed to accelerate a 5 kg cart at 4 m/s²?", answer: "20 N", wrong: ["9 N", "1.25 N", "40 N"], hint: "Multiply mass × acceleration: 5 × 4 = 20 Newtons!" },
    { prompt: "At the very TOP of a roller coaster hill (before dropping), the coaster has maximum:", answer: "Potential energy", wrong: ["Kinetic energy", "Sound energy", "Electrical energy"], hint: "Stored height energy = Potential; motion energy = Kinetic!" },
    { prompt: "A cyclist rides 36 km in 2 hours. What is their average speed (speed = distance ÷ time)?", answer: "18 km/h", wrong: ["72 km/h", "34 km/h", "12 km/h"], hint: "36 ÷ 2 = 18 km/h!" }
  ],
  earth: [
    { prompt: "What causes earthquakes and volcanoes along the edges of Earth's continents?", answer: "Movement of tectonic plates", wrong: ["Ocean tides", "Cloud weight", "Tree roots"], hint: "Earth's crust is broken into giant slowly-moving tectonic plates!" },
    { prompt: "In an energy pyramid (Grass → Rabbit → Fox), which level holds the MOST total energy?", answer: "Producers (Grass)", wrong: ["Top predators (Fox)", "Primary consumers (Rabbit)", "All levels are equal"], hint: "Only ~10% of energy passes up each level—the base has the most!" },
    { prompt: "Which gas do plants ABSORB from the atmosphere during photosynthesis?", answer: "Carbon dioxide (CO₂)", wrong: ["Helium", "Argon", "Neon"], hint: "Plants take in CO₂ and release Oxygen (O₂)!" }
  ],
  viewpoints: [
    { prompt: "Scientist A: 'Dinosaurs vanished due to an asteroid impact.' Scientist B: 'Massive volcanic eruptions cooled the climate.' Both scientists AGREE that:", answer: "A dramatic environmental change ended the dinosaur era", wrong: ["No volcanoes ever erupted", "Dinosaurs still live in caves", "Asteroids cannot hit Earth"], hint: "ACT Conflicting Viewpoints tip: look for the shared common ground!" },
    { prompt: "Which new discovery would MOST STRENGTHEN Scientist A's asteroid hypothesis?", answer: "A worldwide layer of rare space-rock metal (iridium) dated to that exact era", wrong: ["A new species of fern", "Modern ocean temperature charts", "A granite mountain"], hint: "Iridium is rare on Earth's surface but common in asteroids!" },
    { prompt: "Why do scientists repeat an experiment multiple times and average the trials?", answer: "To reduce random measurement error and verify reliability", wrong: ["To change the hypothesis every time", "To hide bad results", "To avoid making graphs"], hint: "Multiple trials make conclusions far more trustworthy!" }
  ]
};

const _bags = new Map();
const _lastPrompt = new Map();
function drawFromBank(levelId, bank) {
  let bag = _bags.get(levelId);
  if (!bag || bag.length === 0) {
    bag = shuffle([...bank]);
    const prev = _lastPrompt.get(levelId);
    if (bag.length > 1 && bag[bag.length - 1].prompt === prev) {
      [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
    }
    _bags.set(levelId, bag);
  }
  const item = bag.pop();
  _lastPrompt.set(levelId, item.prompt);
  return item;
}

export function generateHypothesisQuestion(levelId) {
  const bank = BANKS[levelId] || BANKS.experiment;
  const item = drawFromBank(levelId, bank);
  return {
    prompt: item.prompt,
    svg: item.svg || "",
    hint: item.hint,
    answer: item.answer,
    choices: shuffle([item.answer, ...item.wrong])
  };
}

export const LEVELS = [
  {
    id: "experiment", index: 0, number: 1, name: "Experiment Island", subtitle: "Variables & control groups!", badge: "NGSS SEP",
    focus: "Independent/Dependent Variables & Fair Tests", mazeW: 15, mazeH: 11, monsterCount: 3, questionsNeeded: 5, paceSec: 36,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/nursery_tiles.png",
    palette: { floorA: "#fff6e8", floorB: "#fbead4", wallFill: "#89b7e5", wallTop: "#b8d9f8", wallStroke: "#3e6494", accent: "#f59e0b", badgeBg: "#fef3c7" },
    monsters: [{ id: "goblin", name: "Control-Group Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Control-Group Goblin", ["I forgot my control group—can you spot the flaw?!", "Independent vs. Dependent variables—GO!", "Experiment Island race!"]), defeatQuips: makeDefeatQuips("Control-Group Goblin") }],
    boss: { id: "owl", name: "Method Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Method Owl", ["HOO! Design a fair experiment to escape!", "Science begins with a testable hypothesis!", "Island Boss!"]), defeatQuips: makeDefeatQuips("Method Owl") }
  },
  {
    id: "graphs", index: 1, number: 2, name: "Graph & Table Gorge", subtitle: "Read live ACT lab charts!", badge: "ACT Data",
    focus: "Reading Line Graphs, Tables & Interpolation", mazeW: 17, mazeH: 11, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/elementary_tiles.png",
    palette: { floorA: "#f4f6fb", floorB: "#e5ecf7", wallFill: "#4d78b8", wallTop: "#75a1de", wallStroke: "#243b63", accent: "#3b82f6", badgeBg: "#dbeafe" },
    monsters: [{ id: "imp", name: "Data-Spike Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Data-Spike Imp", ["Check the X and Y axes before answering!", "Interpolate fast to cross the Gorge!", "Data Graph showdown!"]), defeatQuips: makeDefeatQuips("Data-Spike Imp") }],
    boss: { id: "dragon", name: "Chart Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Chart Dragon", ["ROAR! Direct or inverse trend—choose!", "Data charts are 40% of ACT Science!", "Graph Boss!"]), defeatQuips: makeDefeatQuips("Chart Dragon") }
  },
  {
    id: "genetics", index: 2, number: 3, name: "Cell & Genetics Lab", subtitle: "Punnett squares & DNA!", badge: "Biology",
    focus: "Organelles, DNA Base Pairing & Punnett Squares", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/highschool_tiles.png",
    palette: { floorA: "#f0fdf4", floorB: "#dcfce7", wallFill: "#16a34a", wallTop: "#4ade80", wallStroke: "#14532d", accent: "#10b981", badgeBg: "#d1fae5" },
    monsters: [{ id: "mimic", name: "Mitosis Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Mitosis Mimic", ["A pairs with T, C pairs with...?!", "Solve my Bb × Bb Punnett square!", "Genetics Lab sprint!"]), defeatQuips: makeDefeatQuips("Mitosis Mimic") }],
    boss: { id: "teddy", name: "DNA Teddy", sprite: "./assets/sprites/monsters/sleepy-teddy.png", quips: makeQuips("DNA Teddy", ["Powerhouse of the cell—say it fast!", "Crack the genetic code to escape!", "Biology Boss!"]), defeatQuips: makeDefeatQuips("DNA Teddy") }
  },
  {
    id: "chemistry", index: 3, number: 4, name: "Periodic & Reaction Forge", subtitle: "pH, atoms & balancing!", badge: "Chemistry",
    focus: "Protons/Electrons, pH Scale & Balancing Equations", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/college_tiles.png",
    palette: { floorA: "#fff7ed", floorB: "#ffedd5", wallFill: "#ea580c", wallTop: "#fb923c", wallStroke: "#7c2d12", accent: "#f97316", badgeBg: "#ffedd5" },
    monsters: [{ id: "imp2", name: "Beaker Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Beaker Imp", ["pH 2—acid or base?!", "Balance my hydrogen atoms fast!", "Chemistry Forge duel!"]), defeatQuips: makeDefeatQuips("Beaker Imp") }],
    boss: { id: "dragon2", name: "Reaction Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Reaction Dragon", ["Conservation of mass—count every atom!", "Master the periodic table to pass!", "Chemistry Boss!"]), defeatQuips: makeDefeatQuips("Reaction Dragon") }
  },
  {
    id: "physics", index: 4, number: 5, name: "Physics & Energy Arena", subtitle: "F=ma, speed & energy!", badge: "Physics",
    focus: "Newton's Laws (F=ma), Speed & Kinetic/Potential Energy", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/workplace_tiles.png",
    palette: { floorA: "#eff6ff", floorB: "#dbeafe", wallFill: "#2563eb", wallTop: "#60a5fa", wallStroke: "#1e3a8a", accent: "#0ea5e9", badgeBg: "#e0f2fe" },
    monsters: [{ id: "owl2", name: "Newton Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Newton Owl", ["F equals m times a—calculate fast!", "Potential vs. Kinetic energy at the hill top!", "Physics Arena chase!"]), defeatQuips: makeDefeatQuips("Newton Owl") }],
    boss: { id: "count", name: "Count Velocity", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Count Velocity", ["I vant to calculate your acceleration! Ah ah ah!", "Speed = Distance ÷ Time!", "Physics Boss!"]), defeatQuips: makeDefeatQuips("Count Velocity") }
  },
  {
    id: "earth", index: 5, number: 6, name: "Earth & Climate Station", subtitle: "Plates, ecosystems & CO₂!", badge: "Earth Sci",
    focus: "Plate Tectonics, Energy Pyramids & Carbon Cycle", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/dungeon_tiles.png",
    palette: { floorA: "#e6e2ec", floorB: "#d6d0e0", wallFill: "#5e5478", wallTop: "#7f73a1", wallStroke: "#2e2740", accent: "#10b981", badgeBg: "#d1fae5" },
    monsters: [{ id: "goblin2", name: "Tectonic Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Tectonic Goblin", ["Shaking plates! What causes earthquakes?!", "Only 10% of energy moves up the food pyramid!", "Earth Station sprint!"]), defeatQuips: makeDefeatQuips("Tectonic Goblin") }],
    boss: { id: "dragon3", name: "Climate Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Climate Dragon", ["Master Earth's cycles to unlock the Summit!", "Plants absorb CO₂ and release O₂!", "Earth Science Boss!"]), defeatQuips: makeDefeatQuips("Climate Dragon") }
  },
  {
    id: "viewpoints", index: 6, number: 7, name: "Research Boss Summit", subtitle: "Conflicting scientists!", badge: "ACT/GED Boss",
    focus: "ACT Science Conflicting Viewpoints & Evidence", mazeW: 23, mazeH: 17, monsterCount: 5, questionsNeeded: 5, paceSec: 44,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/vampire_tiles.png",
    palette: { floorA: "#f2e7ee", floorB: "#e5d5df", wallFill: "#742a4a", wallTop: "#9b3d66", wallStroke: "#3b1124", accent: "#a855f7", badgeBg: "#f3e8ff" },
    monsters: [{ id: "mimic2", name: "Peer-Review Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Peer-Review Mimic", ["Compare Scientist A vs. Scientist B carefully!", "Which evidence strengthens the asteroid theory?!", "Summit showdown!"]), defeatQuips: makeDefeatQuips("Peer-Review Mimic") }],
    boss: { id: "count2", name: "Grand Scientist Count", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Grand Scientist Count", ["Final Boss! Conquer GED & ACT Science Reasoning!", "Prove your scientific thinking!", "Grand Victory awaits!"]), defeatQuips: makeDefeatQuips("Grand Scientist Count") }
  }
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
