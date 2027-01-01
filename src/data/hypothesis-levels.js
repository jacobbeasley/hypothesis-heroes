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

const SVG_BAR_CHART = `<svg viewBox="0 0 240 125" width="240" height="125" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="120" y="14" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#1b2a4a">Tomato Height vs. Fertilizer</text>
  <line x1="34" y1="22" x2="34" y2="98" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="34" y1="98" x2="226" y2="98" stroke="#1b2a4a" stroke-width="2"/>
  <rect x="46" y="68" width="32" height="30" fill="#94a3b8" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="62" y="64" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace">10cm</text>
  <text x="62" y="110" text-anchor="middle" font-size="9" font-family="monospace">0g</text>
  <rect x="92" y="46" width="32" height="52" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="108" y="42" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace">18cm</text>
  <text x="108" y="110" text-anchor="middle" font-size="9" font-family="monospace">5g</text>
  <rect x="138" y="28" width="32" height="70" fill="#22c55e" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="154" y="24" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace">24cm</text>
  <text x="154" y="110" text-anchor="middle" font-size="9" font-family="monospace">10g</text>
  <rect x="184" y="34" width="32" height="64" fill="#f59e0b" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="200" y="30" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace">22cm</text>
  <text x="200" y="110" text-anchor="middle" font-size="9" font-family="monospace">15g</text>
  <text x="14" y="62" font-size="9" font-family="monospace" transform="rotate(-90 14,62)">Height (cm)</text>
</svg>`;

const SVG_DIST_TIME_FLAT = `<svg viewBox="0 0 220 120" width="220" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <line x1="34" y1="15" x2="34" y2="95" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="34" y1="95" x2="205" y2="95" stroke="#1b2a4a" stroke-width="2"/>
  <polyline points="34,95 84,50 156,50 198,22" fill="none" stroke="#2563eb" stroke-width="3"/>
  <line x1="84" y1="50" x2="156" y2="50" stroke="#ef4444" stroke-width="4"/>
  <text x="120" y="42" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#dc2626">FLAT LINE</text>
  <text x="120" y="112" text-anchor="middle" font-size="10" font-family="monospace">Time (s) →</text>
  <text x="16" y="56" font-size="9" font-family="monospace" transform="rotate(-90 16,56)">Distance</text>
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

const SVG_CELL_COMPARE = `<svg viewBox="0 0 260 120" width="260" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="65" y="15" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#15803d">PLANT CELL</text>
  <rect x="16" y="22" width="98" height="86" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>
  <circle cx="48" cy="54" r="14" fill="#a855f7" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="48" y="57" text-anchor="middle" font-size="7" fill="#fff" font-family="monospace">Nuc</text>
  <ellipse cx="88" cy="44" rx="14" ry="8" fill="#16a34a" stroke="#1b2a4a" stroke-width="1.2"/>
  <text x="88" y="47" text-anchor="middle" font-size="6.5" fill="#fff" font-family="monospace">Chl</text>
  <ellipse cx="82" cy="84" rx="15" ry="9" fill="#f97316" stroke="#1b2a4a" stroke-width="1.2"/>
  <text x="82" y="87" text-anchor="middle" font-size="6.5" fill="#fff" font-family="monospace">Mito</text>
  <text x="65" y="116" text-anchor="middle" font-size="8" font-family="monospace" fill="#15803d">Cell Wall + Chloroplast</text>

  <text x="195" y="15" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#2563eb">ANIMAL CELL</text>
  <ellipse cx="195" cy="65" rx="48" ry="40" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="182" cy="58" r="14" fill="#a855f7" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="182" y="61" text-anchor="middle" font-size="7" fill="#fff" font-family="monospace">Nuc</text>
  <ellipse cx="215" cy="78" rx="15" ry="9" fill="#f97316" stroke="#1b2a4a" stroke-width="1.2"/>
  <text x="215" y="81" text-anchor="middle" font-size="6.5" fill="#fff" font-family="monospace">Mito</text>
  <text x="195" y="116" text-anchor="middle" font-size="8" font-family="monospace" fill="#2563eb">Flexible Membrane</text>
</svg>`;

const SVG_PH_SCALE = `<svg viewBox="0 0 260 110" width="260" height="110" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="130" y="16" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#1b2a4a">pH SCALE (0 – 14)</text>
  <defs>
    <linearGradient id="phGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ef4444"/><stop offset="45%" stop-color="#facc15"/>
      <stop offset="50%" stop-color="#22c55e"/><stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
  </defs>
  <rect x="20" y="34" width="220" height="22" rx="4" fill="url(#phGrad)" stroke="#1b2a4a" stroke-width="1.8"/>
  <line x1="130" y1="28" x2="130" y2="62" stroke="#1b2a4a" stroke-width="2"/>
  <circle cx="51" cy="45" r="5" fill="#fff" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="51" y="75" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace" fill="#dc2626">Lemon (2)</text>
  <text x="130" y="75" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace" fill="#15803d">Water (7)</text>
  <circle cx="162" cy="45" r="5" fill="#fff" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="195" y="75" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace" fill="#2563eb">Baking Soda (9)</text>
  <text x="38" y="98" font-size="9" font-weight="bold" font-family="monospace" fill="#dc2626">0 ACID</text>
  <text x="130" y="98" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace" fill="#15803d">NEUTRAL</text>
  <text x="225" y="98" text-anchor="end" font-size="9" font-weight="bold" font-family="monospace" fill="#2563eb">BASE 14</text>
</svg>`;

const SVG_BALANCED_EQ = `<svg viewBox="0 0 260 105" width="260" height="105" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="130" y="16" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#1b2a4a">CONSERVATION OF MASS</text>
  <circle cx="30" cy="46" r="8" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/><circle cx="44" cy="46" r="8" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="30" cy="68" r="8" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/><circle cx="44" cy="68" r="8" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="37" y="92" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace">? H₂</text>
  <text x="66" y="61" font-size="14" font-weight="bold" font-family="monospace">+</text>
  <circle cx="88" cy="57" r="10" fill="#ef4444" stroke="#1b2a4a" stroke-width="1.5"/><circle cx="106" cy="57" r="10" fill="#ef4444" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="97" y="92" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace">O₂</text>
  <text x="132" y="62" text-anchor="middle" font-size="16" font-weight="bold" font-family="monospace">→</text>
  <circle cx="176" cy="46" r="10" fill="#ef4444" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="163" cy="39" r="7" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/><circle cx="189" cy="39" r="7" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="222" cy="66" r="10" fill="#ef4444" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="209" cy="59" r="7" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/><circle cx="235" cy="59" r="7" fill="#38bdf8" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="198" y="92" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace">2 H₂O (4 H, 2 O)</text>
</svg>`;

const SVG_CIRCUIT_COMPARE = `<svg viewBox="0 0 260 115" width="260" height="115" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="65" y="15" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#dc2626">SERIES (1 Loop)</text>
  <rect x="20" y="26" width="90" height="66" fill="none" stroke="#1b2a4a" stroke-width="2.5"/>
  <rect x="13" y="48" width="14" height="22" fill="#f59e0b" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="52" cy="26" r="9" fill="#fde047" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="82" cy="26" r="9" fill="#fde047" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="65" y="106" text-anchor="middle" font-size="8" font-family="monospace">Break 1 → ALL off</text>

  <text x="195" y="15" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#15803d">PARALLEL (2 Paths)</text>
  <rect x="150" y="26" width="90" height="66" fill="none" stroke="#1b2a4a" stroke-width="2.5"/>
  <line x1="150" y1="59" x2="240" y2="59" stroke="#1b2a4a" stroke-width="2.5"/>
  <rect x="143" y="48" width="14" height="22" fill="#f59e0b" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="195" cy="26" r="9" fill="#fde047" stroke="#1b2a4a" stroke-width="1.5"/>
  <circle cx="195" cy="59" r="9" fill="#fde047" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="195" y="106" text-anchor="middle" font-size="8" font-family="monospace">Separate branches</text>
</svg>`;

const SVG_ROLLER_COASTER = `<svg viewBox="0 0 240 110" width="240" height="110" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <path d="M15,92 Q65,12 115,90 T225,52" fill="none" stroke="#2563eb" stroke-width="3.5"/>
  <circle cx="65" cy="36" r="7" fill="#ef4444" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="65" y="22" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace" fill="#dc2626">TOP: Max PE</text>
  <circle cx="132" cy="88" r="7" fill="#22c55e" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="145" y="104" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace" fill="#15803d">BOTTOM: Max KE</text>
</svg>`;

const SVG_ENERGY_PYRAMID = `<svg viewBox="0 0 240 120" width="240" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <polygon points="120,12 88,44 152,44" fill="#fca5a5" stroke="#1b2a4a" stroke-width="1.8"/>
  <text x="120" y="37" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace">Fox 1%</text>
  <polygon points="88,44 58,76 182,76 152,44" fill="#fde047" stroke="#1b2a4a" stroke-width="1.8"/>
  <text x="120" y="64" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace">Rabbit 10%</text>
  <polygon points="58,76 26,108 214,108 182,76" fill="#86efac" stroke="#1b2a4a" stroke-width="1.8"/>
  <text x="120" y="96" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace">Producers (Grass) 100%</text>
</svg>`;

const SVG_VIEWPOINTS_CARD = `<svg viewBox="0 0 260 110" width="260" height="110" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <rect x="8" y="10" width="116" height="90" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="66" y="27" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="monospace" fill="#1d4ed8">SCIENTIST A</text>
  <text x="66" y="47" text-anchor="middle" font-size="8.5" font-family="monospace">Asteroid Impact</text>
  <text x="66" y="63" text-anchor="middle" font-size="8" font-family="monospace">Dust blocked sun</text>
  <text x="66" y="82" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace" fill="#1d4ed8">Clue: Iridium layer</text>

  <rect x="136" y="10" width="116" height="90" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="194" y="27" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="monospace" fill="#b91c1c">SCIENTIST B</text>
  <text x="194" y="47" text-anchor="middle" font-size="8.5" font-family="monospace">Mega Volcanoes</text>
  <text x="194" y="63" text-anchor="middle" font-size="8" font-family="monospace">Ash cooled climate</text>
  <text x="194" y="82" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace" fill="#b91c1c">Clue: Lava traps</text>
</svg>`;

const BANKS = {
  experiment: [
    { prompt: "A student tests how fertilizer amount affects tomato height. What is the INDEPENDENT variable?", svg: SVG_BAR_CHART, answer: "Amount of fertilizer added", wrong: ["Height of the tomato plant", "Type of pot used", "Amount of sunlight"], hint: "Independent = what the scientist intentionally changes!" },
    { prompt: "A student tests how fertilizer amount affects tomato plant height. What is the DEPENDENT variable?", answer: "Height of the tomato plant", wrong: ["Amount of fertilizer", "Brand of ruler", "Color of watering can"], hint: "Dependent = the outcome you MEASURE!" },
    { prompt: "Why does every fair experiment need a CONTROL group (e.g., plants with NO fertilizer)?", svg: SVG_BAR_CHART, answer: "As a baseline to compare whether the fertilizer actually made a difference", wrong: ["To save money on supplies", "To make the chart prettier", "Because plants hate fertilizer"], hint: "Without a baseline, you can't prove what caused the change!" },
    { prompt: "In a paper-airplane test comparing wing shapes, keeping the same paper weight and throw force is a:", answer: "Controlled variable (constant)", wrong: ["Dependent variable", "Hypothesis", "Random error"], hint: "Keeping everything else identical ensures a fair test!" },
    { prompt: "Which statement is a TESTABLE scientific hypothesis?", answer: "If water temperature increases, then sugar will dissolve faster.", wrong: ["Sugar tastes much better than salt.", "Chemistry is the coolest subject.", "Beakers look pretty on shelves."], hint: "A good hypothesis makes a clear, measurable if-then prediction!" },
    { prompt: "A student tests two battery brands in different flashlights with different bulbs. Why is this test FLAWED?", answer: "Too many variables changed at once, so you can't tell what caused the result", wrong: ["Flashlights don't use batteries", "It used too few colors", "Batteries can't be timed"], hint: "Change ONLY ONE independent variable at a time!" },
    { prompt: "What is the main difference between an OBSERVATION and an INFERENCE?", answer: "Observations use direct senses/measurements; inferences explain or interpret them", wrong: ["Observations are guesses; inferences are measurements", "They mean the exact same thing", "Inferences only use microscopes"], hint: "Seeing wet pavement is an observation; concluding it rained is an inference!" },
    { prompt: "Why should a lab report record exact numerical measurements (e.g., 14.2 cm) instead of 'pretty tall'?", answer: "Quantitative data is objective and can be accurately compared and repeated", wrong: ["Numbers look fancier", "Words are banned in science", "Rulers only show guesses"], hint: "Quantitative data removes personal opinion!" },
    { prompt: "If your experimental data DISPROVES your original hypothesis, what should a good scientist do?", answer: "Report the real data honestly and revise the hypothesis", wrong: ["Erase the data so the hypothesis looks right", "Stop doing science forever", "Guess new numbers"], hint: "Disproving a hypothesis is still valuable scientific progress!" },
    { prompt: "Which tool measures liquid volume most accurately in a chemistry lab?", answer: "Graduated cylinder", wrong: ["Triple-beam balance", "Meter stick", "Stopwatch"], hint: "Graduated cylinders are designed for precise milliliter readings!" },
    { prompt: "In this fertilizer bar chart, which group serves as the CONTROL group?", svg: SVG_BAR_CHART, answer: "0 g fertilizer (10 cm)", wrong: ["5 g fertilizer (18 cm)", "10 g fertilizer (24 cm)", "15 g fertilizer (22 cm)"], hint: "The control group receives NO treatment (0 g) so you have a baseline!" },
    { prompt: "Why should a scientist test 30 plants per group instead of just 1 plant per group?", answer: "A larger sample size reduces random variation and makes results more reliable", wrong: ["One plant cannot grow in soil", "To make the ruler longer", "Because 30 is the only legal number"], hint: "One unusual plant could skew results—larger samples average out random quirks!" },
    { prompt: "A student tests whether cold water dissolves salt slower than hot water. What MUST stay constant?", answer: "The amount of water and amount of salt in every beaker", wrong: ["The water temperature", "The time it takes to dissolve", "The brand of notebook"], hint: "Keep everything identical except the ONE variable you're testing (temperature)!" },
    { prompt: "Which lab tool measures the MASS of a solid rock sample in grams?", answer: "Triple-beam balance (or digital scale)", wrong: ["Graduated cylinder", "Thermometer", "Barometer"], hint: "Balances measure mass in grams; graduated cylinders measure liquid volume!" }
  ],
  graphs: [
    { prompt: "Based on the solubility graph, as water temperature INCREASES, dissolved sugar:", svg: SVG_TEMP_GRAPH, answer: "Increases steadily (direct relationship)", wrong: ["Decreases to zero", "Stays completely flat", "Drops then spikes"], hint: "Follow the blue line from left to right—it climbs steadily upward!" },
    { prompt: "Table: At 2 min = 10 cm, 4 min = 20 cm, 6 min = 30 cm. Predict the value at 5 minutes:", answer: "25 cm", wrong: ["15 cm", "35 cm", "50 cm"], hint: "5 minutes is halfway between 4 min (20) and 6 min (30)!" },
    { prompt: "On this distance-time graph, during the FLAT (horizontal) red section, the car is:", svg: SVG_DIST_TIME_FLAT, answer: "Stopped (not moving)", wrong: ["Accelerating fast", "Moving backward", "Flying"], hint: "Flat distance over time means distance isn't changing = speed 0!" },
    { prompt: "On a standard science graph, which axis usually holds the INDEPENDENT variable?", answer: "The horizontal X-axis", wrong: ["The vertical Y-axis", "The title bar", "The legend box"], hint: "Remember DRY MIX: Dependent = Y-axis, Manipulated/Independent = X-axis!" },
    { prompt: "When one variable goes UP as the other variable goes DOWN, this pattern is called an:", answer: "Inverse (negative) relationship", wrong: ["Direct relationship", "Constant line", "Zero correlation"], hint: "Opposite directions (one up, one down) = inverse relationship!" },
    { prompt: "Four trial measurements are 12 g, 14 g, 13 g, and 13 g. What is the MEAN (average)?", answer: "13 g", wrong: ["12 g", "14 g", "52 g"], hint: "Add them (52) and divide by 4 trials = 13 g!" },
    { prompt: "In a data set (10, 11, 10, 12, 48), the single value 48 is very far from the rest. It is called an:", answer: "Outlier", wrong: ["Control", "Median", "Hypothesis"], hint: "An unusually extreme data point is an outlier—check for measurement errors!" },
    { prompt: "Which chart type is BEST for showing how a plant's height changes every day for 3 weeks?", answer: "Line graph", wrong: ["Pie chart", "Venn diagram", "Map"], hint: "Line graphs excel at showing continuous change over time!" },
    { prompt: "Table: Pressure 1 atm → Volume 12 L; 2 atm → 6 L; 3 atm → 4 L. Predict Volume at 4 atm:", answer: "3 L", wrong: ["1 L", "8 L", "16 L"], hint: "Notice Pressure × Volume always equals 12 (4 × 3 = 12)!" },
    { prompt: "Estimating a value BETWEEN two measured data points on a graph is called:", answer: "Interpolation", wrong: ["Evaporation", "Combustion", "Photosynthesis"], hint: "Inter- means 'between'; Extra-polation means extending beyond the data!" },
    { prompt: "According to the tomato bar chart, which fertilizer amount produced the TALLEST plants?", svg: SVG_BAR_CHART, answer: "10 g fertilizer (24 cm)", wrong: ["0 g fertilizer (10 cm)", "5 g fertilizer (18 cm)", "15 g fertilizer (22 cm)"], hint: "Look for the tallest bar on the chart: the green bar at 10 g reaches 24 cm!" },
    { prompt: "Extending a trend line BEYOND the highest measured data point to make a prediction is called:", answer: "Extrapolation", wrong: ["Interpolation", "Distillation", "Condensation"], hint: "Extra- means 'outside/beyond' the measured range!" },
    { prompt: "In the ordered data set (8, 10, 12, 14, 26), what is the MEDIAN (middle value)?", answer: "12", wrong: ["14", "10", "26"], hint: "With 5 sorted numbers, the 3rd number right in the middle is 12!" },
    { prompt: "A pie chart (circle graph) is BEST used to display:", answer: "Parts or percentages of a single whole (adding up to 100%)", wrong: ["Temperature every hour for a week", "Distance vs. time", "Atomic mass vs. radius"], hint: "Each slice of a pie chart represents a percentage of one whole total!" }
  ],
  genetics: [
    { prompt: "In this Bb × Bb Punnett square, what percent of offspring have the recessive trait (bb)?", svg: SVG_PUNNETT, answer: "25% (1 out of 4)", wrong: ["50% (2 out of 4)", "75% (3 out of 4)", "100%"], hint: "Count the yellow 'bb' box: 1 out of 4 boxes = 25%!" },
    { prompt: "In DNA base pairing, Adenine (A) always pairs with Thymine (T), and Cytosine (C) pairs with:", answer: "Guanine (G)", wrong: ["Adenine (A)", "Thymine (T)", "Uracil (U)"], hint: "Easy rhyme: A-T (Apples in the Tree), C-G (Cars in the Garage)!" },
    { prompt: "Which cell organelle converts glucose into usable energy (ATP) and is called the 'powerhouse'?", svg: SVG_CELL_COMPARE, answer: "Mitochondria", wrong: ["Cell wall", "Vacuole", "Ribosome"], hint: "Cellular respiration happens inside the mitochondria!" },
    { prompt: "Which organelle is found in PLANT cells (not animal cells) and performs photosynthesis?", svg: SVG_CELL_COMPARE, answer: "Chloroplast", wrong: ["Mitochondria", "Nucleus", "Cell membrane"], hint: "Chloroplasts contain green chlorophyll to capture sunlight!" },
    { prompt: "If tall stems (T) are dominant over short stems (t), what is the phenotype of a 'Tt' plant?", answer: "Tall stem", wrong: ["Short stem", "Medium stem", "No stem"], hint: "Just one dominant allele (T) masks the recessive allele (t)!" },
    { prompt: "What cell division process creates two genetically IDENTICAL body cells for growth and repair?", answer: "Mitosis", wrong: ["Osmosis", "Evaporation", "Fermentation"], hint: "Mitosis makes identical body cells; Meiosis makes gametes (sperm/egg)!" },
    { prompt: "Which organelle acts as the 'control center' storing a eukaryotic cell's DNA?", answer: "Nucleus", wrong: ["Ribosome", "Cytoplasm", "Cell wall"], hint: "The nucleus holds the chromosomes/DNA blueprint!" },
    { prompt: "In natural selection, organisms with traits best suited to their environment are more likely to:", answer: "Survive and pass those helpful traits to offspring", wrong: ["Change their DNA on command", "Stop needing food", "Become identical clones"], hint: "Helpful inherited variations become more common over generations!" },
    { prompt: "What is the movement of water across a semi-permeable cell membrane from high to low concentration?", answer: "Osmosis", wrong: ["Mitosis", "Combustion", "Erosion"], hint: "Osmosis is specifically the diffusion of WATER across a membrane!" },
    { prompt: "A random change in the sequence of DNA bases is called a:", answer: "Mutation", wrong: ["Reaction", "Friction", "Solution"], hint: "Mutations can be neutral, harmful, or occasionally beneficial!" },
    { prompt: "Looking at the Plant vs. Animal Cell diagram, which two structures are found in PLANT cells but NOT animal cells?", svg: SVG_CELL_COMPARE, answer: "Cell wall and chloroplasts", wrong: ["Nucleus and mitochondria", "Cell membrane and cytoplasm", "Ribosomes and DNA"], hint: "Plant cells have a rigid green cell wall and chloroplasts for photosynthesis!" },
    { prompt: "Which cell division process creates reproductive gametes (sperm and egg) with HALF the normal chromosomes?", answer: "Meiosis", wrong: ["Mitosis", "Osmosis", "Photosynthesis"], hint: "Meiosis halves the chromosome count so fertilization restores the full set!" },
    { prompt: "If an organism has genotype 'bb' (two identical recessive alleles), how do geneticists describe it?", svg: SVG_PUNNETT, answer: "Homozygous recessive", wrong: ["Heterozygous", "Homozygous dominant", "Polygenic"], hint: "Homo- means 'same' (bb = two identical recessive alleles)!" },
    { prompt: "Which tiny cell organelle builds proteins by reading mRNA instructions?", answer: "Ribosome", wrong: ["Vacuole", "Cell wall", "Chloroplast"], hint: "Ribosomes are the protein factories of every living cell!" }
  ],
  chemistry: [
    { prompt: "On the pH scale (0–14), pure water is neutral (7). Lemon juice has pH 2, so it is a strong:", svg: SVG_PH_SCALE, answer: "Acid", wrong: ["Base", "Neutral salt", "Noble gas"], hint: "pH < 7 = Acid; pH 7 = Neutral; pH > 7 = Base!" },
    { prompt: "Balance the water reaction using the atom diagram:  ___ H₂ + O₂ → 2 H₂O", svg: SVG_BALANCED_EQ, answer: "2", wrong: ["1", "3", "4"], hint: "The right side has 2×2 = 4 Hydrogen atoms, so put 2 in front of H₂!" },
    { prompt: "Which subatomic particle carries a POSITIVE (+) charge inside an atom's nucleus?", answer: "Proton", wrong: ["Electron", "Neutron", "Photon"], hint: "P for Positive = Proton! (Neutron = Neutral, Electron = Negative)" },
    { prompt: "Which subatomic particle orbits outside the nucleus and carries a NEGATIVE (−) charge?", answer: "Electron", wrong: ["Proton", "Neutron", "Isotope"], hint: "Electrons buzz around the nucleus and form chemical bonds!" },
    { prompt: "According to the Law of Conservation of Mass, in a closed chemical reaction, total mass:", svg: SVG_BALANCED_EQ, answer: "Stays exactly the same before and after", wrong: ["Disappears as gas", "Doubles automatically", "Always shrinks by half"], hint: "Atoms are rearranged, never created or destroyed!" },
    { prompt: "Baking soda solution has a pH of 9. On the pH scale, it is a:", svg: SVG_PH_SCALE, answer: "Base (alkaline)", wrong: ["Strong acid", "Neutral liquid", "Pure element"], hint: "Any pH greater than 7 is a Base!" },
    { prompt: "What determines an element's ATOMIC NUMBER on the Periodic Table?", answer: "Number of protons in its nucleus", wrong: ["Number of neutrons", "Its melting point", "Its color"], hint: "Carbon is #6 because every carbon atom has 6 protons!" },
    { prompt: "A chemical bond formed when two atoms SHARE electrons (like in H₂O) is called a:", answer: "Covalent bond", wrong: ["Ionic bond", "Magnetic bond", "Gravity bond"], hint: "Co- means 'together' (sharing valence electrons)!" },
    { prompt: "A block has mass 24 g and volume 6 cm³. What is its DENSITY (Density = Mass ÷ Volume)?", answer: "4 g/cm³", wrong: ["18 g/cm³", "30 g/cm³", "144 g/cm³"], hint: "Divide mass by volume: 24 ÷ 6 = 4 g/cm³!" },
    { prompt: "An EXOTHERMIC reaction (like a hand warmer) feels warm because it:", answer: "Releases heat energy to its surroundings", wrong: ["Absorbs heat from your hand", "Destroys oxygen", "Freezes water"], hint: "Exo- means 'out' (heat exits into the surroundings)!" },
    { prompt: "Using the pH scale diagram, which substance is NEUTRAL (neither acidic nor basic)?", svg: SVG_PH_SCALE, answer: "Pure water (pH 7)", wrong: ["Lemon juice (pH 2)", "Baking soda (pH 9)", "Battery acid (pH 1)"], hint: "pH 7 sits right in the green center of the 0–14 scale!" },
    { prompt: "An ENDOTHERMIC process (like an instant cold pack) feels cold because it:", answer: "Absorbs heat energy from its surroundings", wrong: ["Releases heat into the air", "Creates extra protons", "Destroys mass"], hint: "Endo- means 'in'—heat flows INTO the reaction from your hand!" },
    { prompt: "When sodium (Na) transfers an electron to chlorine (Cl) to form table salt (NaCl), what bond forms?", answer: "Ionic bond", wrong: ["Covalent bond", "Hydrogen bond", "Nuclear bond"], hint: "Transferring electrons creates opposite + and − ions that attract!" },
    { prompt: "Elements in the same vertical column (group) of the Periodic Table react similarly because they share the same:", answer: "Number of valence (outer-shell) electrons", wrong: ["Atomic mass", "Melting point", "Number of neutrons"], hint: "Outer-shell valence electrons control how atoms bond!" }
  ],
  physics: [
    { prompt: "Newton's 2nd Law (F = m × a): What force is needed to accelerate a 5 kg cart at 4 m/s²?", answer: "20 N", wrong: ["9 N", "1.25 N", "40 N"], hint: "Multiply mass × acceleration: 5 × 4 = 20 Newtons!" },
    { prompt: "At the very TOP of this roller coaster hill (before dropping), the coaster has maximum:", svg: SVG_ROLLER_COASTER, answer: "Potential energy", wrong: ["Kinetic energy", "Sound energy", "Electrical energy"], hint: "Stored height energy = Potential; motion energy = Kinetic!" },
    { prompt: "A cyclist rides 36 km in 2 hours. What is their average speed (speed = distance ÷ time)?", answer: "18 km/h", wrong: ["72 km/h", "34 km/h", "12 km/h"], hint: "36 ÷ 2 = 18 km/h!" },
    { prompt: "Newton's 1st Law (Inertia) explains why passengers lurch forward when a bus brakes suddenly:", answer: "Objects in motion tend to stay in motion unless acted on by a force", wrong: ["Gravity reverses inside buses", "Mass disappears while braking", "Friction pushes people forward"], hint: "Your body wants to keep moving forward until the seatbelt stops it!" },
    { prompt: "Newton's 3rd Law says for every action force, there is an:", answer: "Equal and opposite reaction force", wrong: ["Smaller downward force", "Double sideways force", "Zero reaction"], hint: "Rockets push gas down, and the gas pushes the rocket UP!" },
    { prompt: "What force opposes the sliding motion between two touching surfaces (like tires on a road)?", answer: "Friction", wrong: ["Buoyancy", "Magnetism", "Radiation"], hint: "Friction converts motion energy into heat and slows sliding objects!" },
    { prompt: "In a wave, the number of complete wave cycles passing a point each second is its:", answer: "Frequency (measured in Hertz)", wrong: ["Amplitude", "Density", "Mass"], hint: "Higher frequency = more waves per second (and higher pitch in sound)!" },
    { prompt: "A 10 N push moves a box 3 meters. How much WORK is done (Work = Force × Distance)?", answer: "30 Joules", wrong: ["13 Joules", "7 Joules", "3.3 Joules"], hint: "Work = 10 N × 3 m = 30 Joules!" },
    { prompt: "In this circuit diagram, what happens if you remove one bulb from the SERIES circuit?", svg: SVG_CIRCUIT_COMPARE, answer: "The path breaks and all bulbs turn off", wrong: ["The other bulbs shine brighter", "Nothing changes", "The battery reverses"], hint: "A series circuit has only ONE loop for current to flow!" },
    { prompt: "Which type of heat transfer carries warmth from the Sun through empty space to Earth?", answer: "Radiation", wrong: ["Conduction", "Convection", "Friction"], hint: "Only electromagnetic radiation can travel through the vacuum of space!" },
    { prompt: "Looking at the circuit diagram, if one bulb burns out in the PARALLEL circuit, the other bulb:", svg: SVG_CIRCUIT_COMPARE, answer: "Stays lit because it has its own separate branch", wrong: ["Immediately turns off", "Explodes", "Stops using the battery"], hint: "Parallel circuits provide multiple independent loops for current!" },
    { prompt: "Using Ohm's Law (V = I × R), what voltage pushes 2 Amps of current through a 6-Ohm resistor?", answer: "12 Volts", wrong: ["3 Volts", "8 Volts", "4 Volts"], hint: "Multiply current × resistance: 2 A × 6 Ω = 12 Volts!" },
    { prompt: "As the roller coaster speeds down to the BOTTOM of the hill, its potential energy converts into:", svg: SVG_ROLLER_COASTER, answer: "Kinetic energy (energy of motion)", wrong: ["Nuclear energy", "Magnetic energy", "Zero energy"], hint: "Height energy transforms into fast-moving kinetic energy at the bottom!" },
    { prompt: "Which heat transfer method warms a metal spoon sitting in hot soup through direct particle contact?", answer: "Conduction", wrong: ["Radiation", "Evaporation", "Magnetism"], hint: "Conduction transfers heat directly through touching solids!" }
  ],
  earth: [
    { prompt: "What causes earthquakes and volcanoes along the edges of Earth's continents?", answer: "Movement of tectonic plates", wrong: ["Ocean tides", "Cloud weight", "Tree roots"], hint: "Earth's crust is broken into giant slowly-moving tectonic plates!" },
    { prompt: "In this energy pyramid (Grass → Rabbit → Fox), which level holds the MOST total energy?", svg: SVG_ENERGY_PYRAMID, answer: "Producers (Grass)", wrong: ["Top predators (Fox)", "Primary consumers (Rabbit)", "All levels are equal"], hint: "Only ~10% of energy passes up each level—the base has the most!" },
    { prompt: "Which gas do plants ABSORB from the atmosphere during photosynthesis?", answer: "Carbon dioxide (CO₂)", wrong: ["Helium", "Argon", "Neon"], hint: "Plants take in CO₂ and release Oxygen (O₂)!" },
    { prompt: "Which rock type forms when melted magma or lava cools and hardens?", answer: "Igneous rock", wrong: ["Sedimentary rock", "Metamorphic rock", "Limestone only"], hint: "Ignis means 'fire' — igneous rocks cool from molten rock!" },
    { prompt: "Fossils are MOST commonly preserved inside which type of rock?", answer: "Sedimentary rock", wrong: ["Molten magma", "Pure iron", "Obsidian lava"], hint: "Layers of mud and sand gently bury organisms and harden into sedimentary rock!" },
    { prompt: "What causes Earth's four SEASONS (spring, summer, autumn, winter)?", answer: "The 23.5° tilt of Earth's axis as it orbits the Sun", wrong: ["Earth moving millions of miles closer in July", "The Moon blocking sunlight", "Ocean currents reversing"], hint: "When your hemisphere tilts toward the Sun, sunlight hits more directly = summer!" },
    { prompt: "What is the main cause of ocean TIDES (high tide and low tide) on Earth?", answer: "Gravitational pull of the Moon (and Sun)", wrong: ["Underwater volcanoes", "Fish swimming", "Wind alone"], hint: "The Moon's gravity pulls Earth's ocean water into tidal bulges!" },
    { prompt: "Which layer of Earth's atmosphere contains the ozone layer that blocks harmful UV rays?", answer: "Stratosphere", wrong: ["Core", "Mantle", "Crust"], hint: "The stratosphere sits right above the troposphere and holds the ozone shield!" },
    { prompt: "In an ecosystem, fungi and bacteria that break down dead matter into soil nutrients are:", answer: "Decomposers", wrong: ["Producers", "Apex predators", "Herbivores"], hint: "Decomposers recycle nutrients back to plants!" },
    { prompt: "Which energy source is RENEWABLE (naturally replenished on a human timescale)?", answer: "Solar and wind power", wrong: ["Coal", "Crude oil", "Natural gas"], hint: "Fossil fuels take millions of years to form; sunlight and wind renew daily!" },
    { prompt: "In the water cycle, what process turns liquid ocean water into water vapor rising into the air?", answer: "Evaporation", wrong: ["Precipitation", "Freezing", "Erosion"], hint: "Heat from the Sun evaporates liquid water into invisible water vapor!" },
    { prompt: "Which rock type forms when existing rock is transformed by intense HEAT and PRESSURE underground?", answer: "Metamorphic rock", wrong: ["Igneous rock", "Sedimentary rock", "Sandstone only"], hint: "Meta-morph means 'change form' under heat and pressure!" },
    { prompt: "Why do greenhouse gases like CO₂ and methane warm Earth's lower atmosphere?", answer: "They trap outgoing infrared heat radiating from Earth's surface", wrong: ["They block all sunlight from reaching Earth", "They spin Earth faster", "They turn oceans into ice"], hint: "Greenhouse gases act like a blanket trapping outgoing heat!" },
    { prompt: "At a DIVERGENT tectonic plate boundary (like the Mid-Atlantic Ridge), two plates:", answer: "Pull apart, allowing magma to rise and form new crust", wrong: ["Collide to form Himalayan peaks", "Freeze solid forever", "Disappear into space"], hint: "Di-verge = divide / move apart!" }
  ],
  viewpoints: [
    { prompt: "Scientist A: 'Dinosaurs vanished due to an asteroid impact.' Scientist B: 'Massive volcanic eruptions cooled the climate.' Both scientists AGREE that:", svg: SVG_VIEWPOINTS_CARD, answer: "A dramatic environmental change ended the dinosaur era", wrong: ["No volcanoes ever erupted", "Dinosaurs still live in caves", "Asteroids cannot hit Earth"], hint: "ACT Conflicting Viewpoints tip: look for the shared common ground!" },
    { prompt: "Which new discovery would MOST STRENGTHEN Scientist A's asteroid hypothesis?", svg: SVG_VIEWPOINTS_CARD, answer: "A worldwide layer of rare space-rock metal (iridium) dated to that exact era", wrong: ["A new species of fern", "Modern ocean temperature charts", "A granite mountain"], hint: "Iridium is rare on Earth's surface but common in asteroids!" },
    { prompt: "Why do scientists repeat an experiment multiple times and average the trials?", answer: "To reduce random measurement error and verify reliability", wrong: ["To change the hypothesis every time", "To hide bad results", "To avoid making graphs"], hint: "Multiple trials make conclusions far more trustworthy!" },
    { prompt: "Why does a double-blind medical study hide who gets the real medicine vs. placebo?", answer: "To prevent researcher or patient expectations from biasing the results", wrong: ["To save money on labels", "Because doctors forget names", "To make pills taste sweeter"], hint: "Blinding eliminates placebo effect and observer bias!" },
    { prompt: "Ice-cream sales and sunburns both rise in July. Why is 'ice cream causes sunburn' WRONG?", answer: "Correlation does not prove causation—a third factor (hot summer sun) drives both", wrong: ["Ice cream is always cold", "Nobody buys ice cream in July", "Sunburns only happen in winter"], hint: "Look for a hidden third variable (hot weather) causing both!" },
    { prompt: "Researcher 1 claims birds navigate using Earth's magnetic field; Researcher 2 says they use star patterns. What test distinguishes them?", answer: "Observe birds under an artificial planetarium sky with an altered magnetic field", wrong: ["Weigh the birds on a scale", "Count their feathers", "Feed them different seeds"], hint: "To separate two hypotheses, design an experiment where they predict DIFFERENT outcomes!" },
    { prompt: "What does PEER REVIEW mean before a scientific study is published?", answer: "Independent experts check the methods, math, and evidence for errors", wrong: ["The author's friends vote 'like'", "A computer translates it to Latin", "The paper is kept secret"], hint: "Peer review catches flaws before claims become accepted science!" },
    { prompt: "A poll of 15 students in a chess club concludes '90% of teens love chess.' What is the main flaw?", answer: "Biased, unrepresentative sample (and tiny sample size)", wrong: ["Chess has too many pieces", "Percentages can't reach 90%", "Polls can't ask teens"], hint: "A fair survey requires a large, RANDOM sample of the whole population!" },
    { prompt: "In science, a THEORY (like Germ Theory or Plate Tectonics) is:", answer: "A broad explanation supported by vast, repeatedly tested evidence", wrong: ["A wild untested guess", "An opinion nobody checked", "A single lab mistake"], hint: "Scientific theories are heavily verified frameworks, not casual guesses!" },
    { prompt: "Two labs run the exact same experiment and get completely different results. Best next step:", answer: "Compare procedures closely to spot hidden variables or equipment calibration errors", wrong: ["Ignore both labs", "Average the two and never check", "Throw away the microscopes"], hint: "Reproducibility checks uncover subtle experimental differences!" },
    { prompt: "Based on the two scientists' viewpoints, which evidence would MOST WEAKEN Scientist A's single-asteroid claim?", svg: SVG_VIEWPOINTS_CARD, answer: "Fossils showing dinosaur populations were already collapsing 500,000 years before the impact", wrong: ["Finding an impact crater in Mexico", "Measuring modern volcano heights", "Discovering a new fish species"], hint: "If extinction started long BEFORE the asteroid hit, a single impact can't be the sole cause!" },
    { prompt: "Why should a published scientific study openly report its LIMITATIONS and possible sources of error?", answer: "So other scientists can judge confidence in the findings and design stronger follow-up tests", wrong: ["To prove the authors made up data", "Because journals ban perfect results", "To make papers harder to read"], hint: "Transparency helps science self-correct and improve!" },
    { prompt: "An energy-drink ad cites a company-funded study with only 8 people and no control group. Best scientific response:", answer: "Treat the claim skeptically until larger, independent controlled trials confirm it", wrong: ["Accept it as proven fact immediately", "Buy ten cases to test it yourself", "Assume small studies are always right"], hint: "Watch for conflicts of interest, tiny sample sizes, and missing control groups!" },
    { prompt: "When two independent labs test a hypothesis with different methods and get the same result, confidence in the conclusion:", answer: "Increases strongly (converging evidence)", wrong: ["Drops to zero", "Stays completely unchanged", "Becomes untestable"], hint: "Independent replication using different methods is gold-standard scientific confirmation!" }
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

export const LEVEL_LESSONS = {
  experiment: [
    {
      icon: "🧪",
      title: "Independent vs. Dependent Variables",
      bullets: [
        "Independent Variable: the ONE factor the scientist intentionally changes (e.g., amount of fertilizer).",
        "Dependent Variable: the outcome you MEASURE as a result (e.g., height of the tomato plant).",
        "Controlled Variables (Constants): everything else kept identical so it's a fair test!"
      ],
      spoken: "Independent versus dependent variables! The independent variable is the one thing you intentionally change. The dependent variable is the outcome you measure, and controlled variables stay constant for a fair test."
    },
    {
      icon: "⚖️",
      title: "Control Groups & Fair Tests",
      bullets: [
        "Every fair experiment needs a CONTROL group (like plants with NO fertilizer) as a baseline for comparison.",
        "Never change two variables at once — otherwise you can't tell which one caused the result!",
        "A good hypothesis is a testable If-Then prediction (e.g., If water is warmer, then sugar dissolves faster)."
      ],
      spoken: "Control groups and fair tests! A control group gives you a baseline to compare against. Change only one variable at a time, and write a testable if-then hypothesis."
    },
    {
      icon: "📏",
      title: "Observations, Data & Lab Tools",
      bullets: [
        "Observations use direct senses or measurements; Inferences interpret or explain what happened.",
        "Record quantitative (numerical) data like 14.2 cm instead of vague words like 'pretty tall'.",
        "Use a graduated cylinder for accurate liquid volume — and if data disproves your hypothesis, report it honestly and revise!"
      ],
      spoken: "Observations, data, and lab tools! Observations are direct facts; inferences are interpretations. Use exact numbers, measure liquid volume with a graduated cylinder, and always report real data honestly."
    }
  ],
  graphs: [
    {
      icon: "📈",
      title: "Reading Axes (Remember DRY MIX!)",
      bullets: [
        "X-axis (horizontal): holds the Manipulated / Independent variable (MIX).",
        "Y-axis (vertical): holds the Dependent / Responding variable (DRY).",
        "Line graphs are best for showing continuous change over time!"
      ],
      spoken: "Reading science graphs! Remember DRY MIX: Dependent goes on the Y-axis, and Independent goes on the X-axis. Line graphs are ideal for showing change over time."
    },
    {
      icon: "↗️↘️",
      title: "Direct, Inverse & Flat Lines",
      bullets: [
        "Direct (positive) relationship: both variables rise together (e.g., hotter water dissolves more sugar).",
        "Inverse (negative) relationship: one goes UP while the other goes DOWN (e.g., Pressure × Volume = constant).",
        "A completely FLAT horizontal line on a distance-time graph means the object is STOPPED (speed = 0)."
      ],
      spoken: "Direct, inverse, and flat lines! In a direct relationship, both values rise together. In an inverse relationship, one rises while the other falls. A flat distance line means the object is stopped."
    },
    {
      icon: "🎯",
      title: "Mean, Outliers & Interpolation",
      bullets: [
        "Mean (average) = sum of all trials divided by the number of trials.",
        "An Outlier is a single extreme value far from the rest — always check it for measurement error!",
        "Interpolation means estimating a value BETWEEN two measured points on a table or graph."
      ],
      spoken: "Mean, outliers, and interpolation! Find the mean by adding trials and dividing by the count. Watch out for extreme outliers, and use interpolation to estimate values between measured data points."
    }
  ],
  genetics: [
    {
      icon: "🧬",
      title: "Punnett Squares & DNA Pairing",
      bullets: [
        "In a Bb × Bb Punnett square, the 4 boxes are BB, Bb, Bb, and bb — so recessive (bb) is 25% (1/4)!",
        "Just one dominant allele (T) masks a recessive allele (t), so Tt shows the dominant Tall trait.",
        "DNA Base Pairing: Adenine (A) pairs with Thymine (T), and Cytosine (C) pairs with Guanine (G)!"
      ],
      spoken: "Punnett squares and DNA pairing! In a B-b by B-b cross, 25 percent of offspring are recessive b-b. One dominant allele masks a recessive one. In DNA, A always pairs with T, and C always pairs with G."
    },
    {
      icon: "🔬",
      title: "Cell Organelles",
      bullets: [
        "Nucleus: the cell's control center that stores DNA.",
        "Mitochondria: the 'powerhouse' that converts glucose into usable energy (ATP).",
        "Chloroplasts: found in PLANT cells (not animal cells) to perform photosynthesis!"
      ],
      spoken: "Cell organelles! The nucleus stores DNA, mitochondria are the powerhouse converting glucose into ATP energy, and plant cells have chloroplasts for photosynthesis."
    },
    {
      icon: "🌱",
      title: "Mitosis, Osmosis & Evolution",
      bullets: [
        "Mitosis divides one cell into two genetically IDENTICAL body cells for growth and repair.",
        "Osmosis is the movement of WATER across a semi-permeable membrane from high to low concentration.",
        "Mutations are random changes in DNA; Natural Selection favors traits that help organisms survive and reproduce!"
      ],
      spoken: "Mitosis, osmosis, and natural selection! Mitosis makes identical body cells. Osmosis moves water across cell membranes. Helpful inherited variations become more common through natural selection."
    }
  ],
  chemistry: [
    {
      icon: "⚛️",
      title: "Inside the Atom",
      bullets: [
        "Protons carry a POSITIVE (+) charge in the nucleus — an element's Atomic Number equals its proton count!",
        "Neutrons sit in the nucleus with ZERO (neutral) charge.",
        "Electrons carry a NEGATIVE (−) charge orbiting outside; sharing electrons forms a Covalent Bond!"
      ],
      spoken: "Inside the atom! Protons are positive and set the atomic number. Neutrons are neutral, and negative electrons orbit outside. When atoms share electrons, they form a covalent bond."
    },
    {
      icon: "🍋🧼",
      title: "The pH Scale (0 to 14)",
      bullets: [
        "pH less than 7 = Acid (like lemon juice at pH 2).",
        "pH equal to 7 = Neutral (pure water).",
        "pH greater than 7 = Base / Alkaline (like baking soda solution at pH 9)."
      ],
      spoken: "The pH scale runs from zero to fourteen! Below seven is an acid like lemon juice, seven is neutral pure water, and above seven is a base like baking soda."
    },
    {
      icon: "⚖️🔥",
      title: "Conservation of Mass, Density & Heat",
      bullets: [
        "Law of Conservation of Mass: total mass stays identical before and after a closed chemical reaction (2 H₂ + O₂ → 2 H₂O).",
        "Density = Mass ÷ Volume (e.g., 24 g ÷ 6 cm³ = 4 g/cm³).",
        "Exothermic reactions release heat to their surroundings (making hand warmers feel warm)!"
      ],
      spoken: "Conservation of mass, density, and heat! Atoms are rearranged, never destroyed, so total mass stays constant. Density equals mass divided by volume, and exothermic reactions release heat."
    }
  ],
  physics: [
    {
      icon: "🚀",
      title: "Newton's Three Laws of Motion",
      bullets: [
        "1st Law (Inertia): objects stay at rest or keep moving unless acted on by a force.",
        "2nd Law (F = m × a): Force equals Mass × Acceleration (5 kg × 4 m/s² = 20 N).",
        "3rd Law: every action force has an equal and opposite reaction force!"
      ],
      spoken: "Newton's three laws of motion! First law is inertia. Second law is Force equals mass times acceleration. Third law says every action has an equal and opposite reaction."
    },
    {
      icon: "🎢",
      title: "Energy, Speed, Work & Friction",
      bullets: [
        "Potential Energy is stored height energy (highest at the top of a hill); Kinetic Energy is motion energy.",
        "Average Speed = Distance ÷ Time (36 km ÷ 2 hr = 18 km/h); Work = Force × Distance (in Joules).",
        "Friction opposes sliding motion between touching surfaces and converts motion into heat."
      ],
      spoken: "Energy, speed, work, and friction! Height gives potential energy, speed equals distance divided by time, work equals force times distance in joules, and friction opposes sliding."
    },
    {
      icon: "⚡☀️",
      title: "Waves, Circuits & Heat Transfer",
      bullets: [
        "Wave Frequency (measured in Hertz) is the number of complete waves passing a point each second.",
        "In a SERIES circuit (one single loop), removing one bulb breaks the path and turns ALL bulbs off!",
        "Radiation is the only heat transfer method that travels through the empty vacuum of space."
      ],
      spoken: "Waves, circuits, and heat transfer! Frequency in hertz counts waves per second. In a series circuit, removing one bulb breaks the whole loop. Only radiation carries the Sun's heat through space."
    }
  ],
  earth: [
    {
      icon: "🌋🪨",
      title: "Tectonic Plates & Rocks",
      bullets: [
        "Earth's crust is divided into slowly moving tectonic plates that cause earthquakes and volcanoes at their edges.",
        "Igneous rock cools from melted magma/lava; Sedimentary rock forms in layers and preserves most fossils!"
      ],
      spoken: "Tectonic plates and rocks! Moving tectonic plates cause earthquakes and volcanoes. Igneous rock cools from lava, while layered sedimentary rock preserves fossils."
    },
    {
      icon: "🌍🌊",
      title: "Seasons, Tides & Atmosphere",
      bullets: [
        "Earth's 23.5° axial tilt as it orbits the Sun causes our four seasons.",
        "Ocean tides are mainly caused by the gravitational pull of the Moon.",
        "The Stratosphere contains the ozone layer that shields Earth from harmful UV rays!"
      ],
      spoken: "Seasons, tides, and the atmosphere! Earth's 23.5 degree tilt creates seasons, the Moon's gravity drives ocean tides, and the stratosphere holds the protective ozone layer."
    },
    {
      icon: "🌿☀️",
      title: "Ecosystems & Renewable Energy",
      bullets: [
        "In an energy pyramid, Producers (plants) at the base hold the MOST total energy (~10% passes up each level).",
        "Plants absorb Carbon Dioxide (CO₂) during photosynthesis; fungi & bacteria are Decomposers that recycle nutrients.",
        "Solar and wind are renewable energy sources; coal, oil, and natural gas are nonrenewable fossil fuels."
      ],
      spoken: "Ecosystems and renewable energy! Producers hold the most energy in an energy pyramid, plants absorb carbon dioxide, decomposers recycle dead matter, and solar and wind are renewable."
    }
  ],
  viewpoints: [
    {
      icon: "🔍",
      title: "ACT Conflicting Viewpoints Strategy",
      bullets: [
        "First find what BOTH scientists agree on (common ground), then spot the key claim where they disagree.",
        "To test between two competing hypotheses, pick an experiment where they predict DIFFERENT outcomes!",
        "Look for concrete physical evidence (like an asteroid iridium layer) that directly supports one model."
      ],
      spoken: "Conflicting viewpoints strategy! Identify where both scientists agree, pinpoint where they disagree, and look for evidence or tests that separate the two hypotheses."
    },
    {
      icon: "🧪",
      title: "Reliable Experiments & Avoiding Bias",
      bullets: [
        "Repeat trials and average results to reduce random measurement error.",
        "Double-blind studies hide who receives real medicine vs. placebo to eliminate expectation bias.",
        "Correlation does NOT prove causation — watch for a hidden third variable causing both trends!"
      ],
      spoken: "Reliable experiments and avoiding bias! Repeat trials to reduce random error, use double-blind designs to prevent bias, and remember that correlation does not prove causation."
    },
    {
      icon: "📚",
      title: "Peer Review, Sampling & Theories",
      bullets: [
        "Peer Review means independent experts inspect a study's methods and math before publication.",
        "Fair surveys need a large, RANDOM, representative sample — not a tiny biased group.",
        "A scientific Theory (like Germ Theory) is a broad explanation backed by vast, repeatedly tested evidence!"
      ],
      spoken: "Peer review, sampling, and theories! Independent experts verify studies through peer review, fair polls require random samples, and scientific theories are backed by massive tested evidence."
    }
  ]
};

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
