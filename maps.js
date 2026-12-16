// Interactive SVG Maps, Storyline Swimlanes, and Custom Historical Diagrams
// for Scott Anderson's "Lawrence in Arabia"

const LOCATIONS = {
  constantinople: { x: 170, y: 62,  label: "Constantinople", sub: "Ottoman Capital", region: "ottoman" },
  carchemish:     { x: 382, y: 128, label: "Carchemish",     sub: "Lawrence's Dig (1911–14)", region: "syria" },
  aleppo:         { x: 360, y: 158, label: "Aleppo",         sub: "Ottoman Rail Hub", region: "syria" },
  damascus:       { x: 342, y: 238, label: "Damascus",       sub: "Arab Prize (Oct 1918)", region: "syria" },
  beirut:         { x: 306, y: 224, label: "Beirut",         sub: "Djemal's HQ / Hangings", region: "levant" },
  athlit:         { x: 294, y: 256, label: "Athlit",         sub: "Aaronsohn / NILI Base", region: "palestine" },
  jerusalem:      { x: 296, y: 292, label: "Jerusalem",      sub: "Allenby Enters (Dec 1917)", region: "palestine" },
  beersheba:      { x: 282, y: 318, label: "Beersheba",      sub: "NILI Intel Breakthrough", region: "palestine" },
  deraa:          { x: 342, y: 274, label: "Deraa",          sub: "Rail Junction / Nov 1917", region: "syria" },
  cairo:          { x: 182, y: 330, label: "Cairo",          sub: "British Arab Bureau & Yale", region: "egypt" },
  suez:           { x: 218, y: 332, label: "Suez Canal",     sub: "Prüfer's 1915 Raid Target", region: "egypt" },
  aqaba:          { x: 296, y: 368, label: "Aqaba",          sub: "Surprise Capture (Jul 1917)", region: "arabia" },
  wejh:           { x: 342, y: 446, label: "Wejh",           sub: "Faisal's Northern Base", region: "arabia" },
  yanbu:          { x: 378, y: 492, label: "Yanbu",          sub: "Revolt Saved (Dec 1916)", region: "arabia" },
  medina:         { x: 432, y: 472, label: "Medina",         sub: "Ottoman Rail Terminus", region: "arabia" },
  jeddah:         { x: 404, y: 538, label: "Jeddah",         sub: "Lawrence Lands (Oct 1916)", region: "arabia" },
  mecca:          { x: 434, y: 544, label: "Mecca",          sub: "Sharif Hussein's Revolt", region: "arabia" },
  baghdad:        { x: 520, y: 248, label: "Baghdad / Kut",  sub: "Mesopotamia Front", region: "iraq" }
};

function renderTheaterMap({ highlight = [], routes = [], title = "WWI Middle East Theater (1914–1918)", compact = false } = {}) {
  const hlSet = new Set(highlight);
  const routeSvg = [];

  if (routes.includes("hejaz")) {
    routeSvg.push(`
      <path d="M 342 238 L 342 274 L 352 330 L 384 398 L 432 472"
            fill="none" stroke="#8f262a" stroke-width="3" stroke-dasharray="6,4" opacity="0.9"/>
      <text x="362" y="302" font-size="9.5" font-weight="800" fill="#8f262a">HEJAZ RAILWAY</text>
    `);
  }
  if (routes.includes("aqaba_march")) {
    routeSvg.push(`
      <path d="M 342 446 Q 430 398 398 340 Q 368 318 296 368"
            fill="none" stroke="#c26d1f" stroke-width="3.5" marker-end="url(#arrow-orange)"/>
      <text x="412" y="378" font-size="10" font-weight="800" fill="#9a4f0c">Nefud Desert Arc</text>
    `);
  }
  if (routes.includes("suez_attack")) {
    routeSvg.push(`
      <path d="M 282 318 Q 250 326 223 332"
            fill="none" stroke="#334155" stroke-width="3.2" stroke-dasharray="5,3" marker-end="url(#arrow-slate)"/>
    `);
  }
  if (routes.includes("nili_sea")) {
    routeSvg.push(`
      <path d="M 294 256 Q 238 266 218 322"
            fill="none" stroke="#1f5c99" stroke-width="2.8" stroke-dasharray="4,4" marker-end="url(#arrow-blue)"/>
      <text x="208" y="274" font-size="9.5" font-weight="700" fill="#1f5c99">NILI Ship</text>
    `);
  }
  if (routes.includes("damascus_push")) {
    routeSvg.push(`
      <path d="M 296 368 L 336 322 L 342 274 L 342 243"
            fill="none" stroke="#c26d1f" stroke-width="3.4" marker-end="url(#arrow-orange)"/>
      <path d="M 282 318 L 296 292 L 306 244 L 338 240"
            fill="none" stroke="#246b4b" stroke-width="2.8" stroke-dasharray="5,3" marker-end="url(#arrow-green)"/>
    `);
  }
  if (routes.includes("red_sea_voyage")) {
    routeSvg.push(`
      <path d="M 218 332 Q 290 438 400 534"
            fill="none" stroke="#1f5c99" stroke-width="2.8" stroke-dasharray="5,3" marker-end="url(#arrow-blue)"/>
    `);
  }

  const labelOffsets = {
    cairo:     { dx: -10, dy: 2,  anchor: "end" },
    suez:      { dx: 10,  dy: 22, anchor: "start" },
    beersheba: { dx: -10, dy: 10, anchor: "end" },
    jerusalem: { dx: -10, dy: 4,  anchor: "end" },
    athlit:    { dx: -10, dy: -2, anchor: "end" },
    beirut:    { dx: -10, dy: -4, anchor: "end" },
    aqaba:     { dx: -11, dy: 12, anchor: "end" },
    wejh:      { dx: -11, dy: 4,  anchor: "end" },
    yanbu:     { dx: -11, dy: 4,  anchor: "end" },
    jeddah:    { dx: -11, dy: 4,  anchor: "end" },
    medina:    { dx: 11,  dy: 2,  anchor: "start" },
    mecca:     { dx: 11,  dy: 4,  anchor: "start" },
    damascus:  { dx: 11,  dy: 2,  anchor: "start" }
  };
  const showSubs = !compact && hlSet.size <= 5;

  const pins = Object.entries(LOCATIONS).map(([key, loc]) => {
    const isHl = hlSet.has(key);
    const r = isHl ? 7.2 : 4;
    const fill = isHl ? "#c26d1f" : "#5a4d3f";
    const stroke = isHl ? "#fffdf8" : "#efe6d3";
    const labelColor = isHl ? "#1c1917" : "#6c5f50";
    const labelWeight = isHl ? "800" : "600";
    const fontSize = isHl ? "11.5" : "9.5";
    const off = labelOffsets[key] || { dx: 10, dy: 4, anchor: "start" };
    const showLabel = isHl || (!compact && ["cairo", "damascus", "jerusalem", "aqaba", "mecca", "constantinople"].includes(key));

    return `
      <g class="map-pin ${isHl ? 'is-active' : ''}">
        ${isHl ? `<circle cx="${loc.x}" cy="${loc.y}" r="13.5" fill="rgba(194,109,31,0.22)"/>` : ""}
        <circle cx="${loc.x}" cy="${loc.y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        ${showLabel ? `
          <text x="${loc.x + off.dx}" y="${loc.y + off.dy}" text-anchor="${off.anchor}" font-size="${fontSize}" font-weight="${labelWeight}" fill="${labelColor}">${loc.label}</text>
          ${isHl && showSubs ? `<text x="${loc.x + off.dx}" y="${loc.y + off.dy + 11}" text-anchor="${off.anchor}" font-size="8.6" fill="#8c4b0e" font-weight="600">${loc.sub}</text>` : ""}
        ` : ""}
      </g>
    `;
  }).join("");

  return `
    <div class="map-box">
      <svg viewBox="0 0 600 580" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${title}">
        <defs>
          <marker id="arrow-orange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#c26d1f"/>
          </marker>
          <marker id="arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#1f5c99"/>
          </marker>
          <marker id="arrow-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/>
          </marker>
          <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#246b4b"/>
          </marker>
        </defs>

        <!-- Water Backdrop -->
        <rect x="0" y="0" width="600" height="580" fill="#c7d8e2"/>

        <!-- Landmasses (Stylized Historical Cartography) -->
        <!-- Anatolia / Ottoman North -->
        <path d="M 110 20 L 580 20 L 580 150 L 385 152 L 320 165 L 285 150 L 145 145 L 110 95 Z" fill="#e8dcc4" stroke="#b39c76" stroke-width="1.5"/>
        <!-- Levant, Syria, Mesopotamia, Arabia -->
        <path d="M 315 150 L 580 150 L 580 570 L 420 570 L 395 520 L 330 440 L 296 368 L 286 384 L 258 360 L 230 330 L 284 300 L 295 250 L 308 210 Z" fill="#f1e6cf" stroke="#b39c76" stroke-width="1.5"/>
        <!-- Egypt & Sinai -->
        <path d="M 0 265 L 195 292 L 222 330 L 260 398 L 295 495 L 330 570 L 0 570 Z" fill="#e9dec7" stroke="#b39c76" stroke-width="1.5"/>
        <!-- Cyprus -->
        <ellipse cx="242" cy="182" rx="22" ry="8" fill="#e8dcc4" stroke="#b39c76" stroke-width="1.2"/>

        <!-- Subtle Cartographic Grid -->
        <g stroke="rgba(120,95,60,0.12)" stroke-width="1">
          <line x1="0" y1="150" x2="600" y2="150"/>
          <line x1="0" y1="300" x2="600" y2="300"/>
          <line x1="0" y1="450" x2="600" y2="450"/>
          <line x1="150" y1="0" x2="150" y2="580"/>
          <line x1="300" y1="0" x2="300" y2="580"/>
          <line x1="450" y1="0" x2="450" y2="580"/>
        </g>

        <!-- Water & Region Labels -->
        <text x="95" y="218" font-size="12" font-style="italic" fill="#4e6f84" letter-spacing="2">MEDITERRANEAN SEA</text>
        <text x="242" y="504" font-size="11.5" font-style="italic" fill="#4e6f84" letter-spacing="2.5" transform="rotate(56 242 504)">RED SEA</text>
        <text x="458" y="330" font-size="11" font-weight="700" fill="#a28b67" letter-spacing="2">SYRIAN DESERT</text>
        <text x="470" y="420" font-size="11" font-weight="700" fill="#a28b67" letter-spacing="2">NEFUD DESERT</text>
        <text x="72" y="420" font-size="12" font-weight="700" fill="#9c8868" letter-spacing="2">EGYPT (BRITISH)</text>
        <text x="260" y="95" font-size="12" font-weight="700" fill="#8f262a" opacity="0.6" letter-spacing="2">OTTOMAN EMPIRE</text>

        <!-- Routes -->
        ${routeSvg.join("")}

        <!-- Pins -->
        ${pins}

        <!-- Title Banner -->
        <rect x="14" y="14" width="330" height="28" rx="6" fill="rgba(28,25,23,0.84)"/>
        <text x="26" y="32" font-size="11.5" font-weight="700" fill="#e5c37a">${title}</text>
      </svg>
    </div>
  `;
}

function renderSykesPicotDiagram() {
  return `
    <div class="map-box">
      <svg viewBox="0 0 600 390" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Conflicting Wartime Promises Map">
        <rect width="600" height="390" fill="#d0dfe8"/>
        <!-- Landmass -->
        <path d="M 150 20 L 580 20 L 580 375 L 185 375 L 195 270 L 210 190 L 220 115 Z" fill="#f1e6cf" stroke="#b39c76" stroke-width="1.5"/>

        <!-- French Direct Zone (Blue) -->
        <path d="M 220 95 L 348 70 L 336 146 L 235 178 L 215 150 Z" fill="rgba(31,92,153,0.34)" stroke="#1f5c99" stroke-width="2"/>
        <text x="234" y="114" font-size="10.5" font-weight="800" fill="#143d66">FRENCH DIRECT</text>
        <text x="234" y="128" font-size="9" fill="#143d66">Lebanon &amp; Coast</text>

        <!-- Zone A (French Influence) -->
        <path d="M 336 146 L 470 112 L 448 200 L 270 228 L 235 178 Z" fill="rgba(31,92,153,0.16)" stroke="#1f5c99" stroke-width="1.8" stroke-dasharray="5,3"/>
        <text x="310" y="170" font-size="11" font-weight="800" fill="#1f5c99">ZONE A (French Sphere)</text>
        <text x="310" y="185" font-size="9.2" fill="#1f5c99">Damascus, Aleppo, Mosul</text>

        <!-- International Palestine (Brown / Balfour) -->
        <path d="M 205 182 L 258 182 L 248 258 L 198 258 Z" fill="rgba(181,131,53,0.42)" stroke="#9a6416" stroke-width="2.2"/>
        <text x="115" y="218" font-size="10.5" font-weight="800" fill="#7a4c0a">PALESTINE</text>
        <text x="90" y="232" font-size="9" fill="#7a4c0a">Promised 3 Ways!</text>
        <line x1="175" y1="222" x2="212" y2="222" stroke="#7a4c0a" stroke-width="1.5"/>

        <!-- Zone B (British Influence) -->
        <path d="M 258 228 L 440 200 L 478 278 L 248 312 Z" fill="rgba(143,38,42,0.16)" stroke="#8f262a" stroke-width="1.8" stroke-dasharray="5,3"/>
        <text x="300" y="262" font-size="11.5" font-weight="800" fill="#8f262a">ZONE B (British Sphere)</text>
        <text x="300" y="276" font-size="9.5" fill="#8f262a">Jordan & Interior Iraq</text>

        <!-- British Direct (Red) -->
        <path d="M 440 200 L 560 190 L 560 320 L 478 278 Z" fill="rgba(143,38,42,0.34)" stroke="#8f262a" stroke-width="2"/>
        <text x="470" y="246" font-size="11" font-weight="800" fill="#68161a">BRITISH DIRECT</text>
        <text x="470" y="260" font-size="9.5" fill="#68161a">Baghdad & Basra</text>

        <!-- Dashed Hussein Promise Overlay -->
        <rect x="216" y="138" width="330" height="220" rx="14" fill="none" stroke="#c26d1f" stroke-width="3" stroke-dasharray="9,5"/>
        <rect x="260" y="330" width="248" height="24" rx="5" fill="#c26d1f"/>
        <text x="384" y="346" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">PROMISED TO SHARIF HUSSEIN (McMahon 1915)</text>

        <!-- Title -->
        <rect x="14" y="14" width="340" height="28" rx="6" fill="rgba(28,25,23,0.88)"/>
        <text x="26" y="32" font-size="11.5" font-weight="700" fill="#e5c37a">The Triple-Promised Land: 1915–1917 Contradictions</text>
      </svg>
    </div>
  `;
}

function renderSwimlaneTimeline() {
  const lanes = [
    { key: "lawrence",  name: "T.E. Lawrence",   sub: "Britain / Arab Revolt", color: "#c26d1f", y: 78 },
    { key: "prufer",    name: "Curt Prüfer",     sub: "Germany / Jihad Plot",  color: "#334155", y: 158 },
    { key: "aaronsohn", name: "Aaron Aaronsohn", sub: "Zionist / NILI Spies",  color: "#1f5c99", y: 238 },
    { key: "yale",      name: "William Yale",    sub: "USA / Oil & Intel",     color: "#246b4b", y: 318 }
  ];

  const years = [
    { label: "1914", x: 180 },
    { label: "1915", x: 310 },
    { label: "1916", x: 460 },
    { label: "1917", x: 640 },
    { label: "1918", x: 820 },
    { label: "1919", x: 960 }
  ];

  const nodes = [
    // Lawrence
    { x: 215, y: 78,  c: "#c26d1f", t: "Carchemish Dig", s: "Ch 3" },
    { x: 335, y: 78,  c: "#c26d1f", t: "Cairo Map Room", s: "Ch 6" },
    { x: 480, y: 78,  c: "#c26d1f", t: "Meets Faisal", s: "Ch 9" },
    { x: 620, y: 78,  c: "#c26d1f", t: "Takes Aqaba", s: "Ch 13" },
    { x: 740, y: 78,  c: "#c26d1f", t: "Deraa Trauma", s: "Ch 15" },
    { x: 855, y: 78,  c: "#c26d1f", t: "Damascus", s: "Ch 18" },
    { x: 965, y: 78,  c: "#c26d1f", t: "Paris Betrayal", s: "Epilogue" },

    // Prüfer
    { x: 215, y: 158, c: "#334155", t: "Cairo Spymaster", s: "Ch 1" },
    { x: 345, y: 158, c: "#334155", t: "Suez Canal Raid", s: "Ch 4" },
    { x: 485, y: 158, c: "#334155", t: "Aids Djemal Pasha", s: "Ch 5–7" },
    { x: 665, y: 158, c: "#334155", t: "Sidelined in Berlin", s: "Ch 12–16" },
    { x: 875, y: 158, c: "#334155", t: "Empire Collapses", s: "Ch 18" },

    // Aaronsohn
    { x: 215, y: 238, c: "#1f5c99", t: "Athlit Agronomist", s: "Ch 1" },
    { x: 355, y: 238, c: "#1f5c99", t: "Locusts & NILI", s: "Ch 5" },
    { x: 495, y: 238, c: "#1f5c99", t: "Reaches London", s: "Ch 9" },
    { x: 625, y: 238, c: "#1f5c99", t: "Beersheba Intel", s: "Ch 14" },
    { x: 755, y: 238, c: "#1f5c99", t: "Sarah Captured", s: "Ch 15" },
    { x: 945, y: 238, c: "#1f5c99", t: "Plane Lost (1919)", s: "Epilogue" },

    // Yale
    { x: 225, y: 318, c: "#246b4b", t: "Standard Oil Scout", s: "Ch 1" },
    { x: 385, y: 318, c: "#246b4b", t: "Jerusalem Oil Road", s: "Ch 5–7" },
    { x: 635, y: 318, c: "#246b4b", t: "Sole US Agent Cairo", s: "Ch 14" },
    { x: 795, y: 318, c: "#246b4b", t: "Warns Washington", s: "Ch 17" },
    { x: 965, y: 318, c: "#246b4b", t: "King-Crane / Paris", s: "Epilogue" }
  ];

  // Vertical Intersection Connectors
  const intersections = [
    { x: 335, y1: 78, y2: 158, label: "Cairo Spy Duel", w: 112 },
    { x: 485, y1: 78, y2: 238, label: "Sykes-Picot & Intel", w: 132 },
    { x: 630, y1: 78, y2: 318, label: "1917 Cairo Convergence", w: 146 },
    { x: 960, y1: 78, y2: 318, label: "Paris Peace", w: 96 }
  ];

  return `
    <div class="map-box" style="background:#fffdf8;">
      <svg viewBox="0 0 1040 385" preserveAspectRatio="xMidYMid meet" role="img" aria-label="4-Protagonist Parallel Timeline and Intersections">
        <!-- Year Columns -->
        ${years.map(yr => `
          <line x1="${yr.x}" y1="32" x2="${yr.x}" y2="365" stroke="rgba(28,25,23,0.1)" stroke-dasharray="4,4"/>
          <text x="${yr.x}" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#766c60">${yr.label}</text>
        `).join("")}

        <!-- Intersection Vertical Glow Lines -->
        ${intersections.map(ix => `
          <line x1="${ix.x}" y1="${ix.y1}" x2="${ix.x}" y2="${ix.y2}" stroke="#b58335" stroke-width="3" stroke-dasharray="3,3" opacity="0.75"/>
          <rect x="${ix.x - ix.w / 2}" y="352" width="${ix.w}" height="21" rx="10" fill="#b58335"/>
          <text x="${ix.x}" y="366" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">${ix.label}</text>
        `).join("")}

        <!-- Swimlanes -->
        ${lanes.map(l => `
          <rect x="10" y="${l.y - 26}" width="142" height="52" rx="8" fill="${l.color}"/>
          <text x="20" y="${l.y - 4}" font-size="12.5" font-weight="800" fill="#fff">${l.name}</text>
          <text x="20" y="${l.y + 13}" font-size="9.5" fill="rgba(255,255,255,0.85)">${l.sub}</text>
          <line x1="158" y1="${l.y}" x2="1015" y2="${l.y}" stroke="${l.color}" stroke-width="3.5" opacity="0.32"/>
        `).join("")}

        <!-- Event Nodes -->
        ${nodes.map(n => `
          <circle cx="${n.x}" cy="${n.y}" r="7.5" fill="${n.c}" stroke="#fffdf8" stroke-width="2.5"/>
          <text x="${n.x}" y="${n.y - 13}" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1c1917">${n.t}</text>
          <text x="${n.x}" y="${n.y + 20}" text-anchor="middle" font-size="9" font-weight="700" fill="${n.c}">${n.s}</text>
        `).join("")}
      </svg>
    </div>
  `;
}

window.Maps = {
  renderTheaterMap,
  renderSykesPicotDiagram,
  renderSwimlaneTimeline
};
