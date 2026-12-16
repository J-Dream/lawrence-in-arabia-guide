// v2 Slide Data for Scott Anderson's "Lawrence in Arabia" (2013)
// Features: Full uncropped archival portraits, interactive maps, parallel storyline trackers,
// AND dedicated in-depth itemized event-by-event summaries for EVERY chapter (Intro + Ch 1–18 + Epilogue).

const SVG_PRUFER = `
<svg viewBox="0 0 240 150" style="width:100%;height:100%;background:linear-gradient(135deg,#243040,#3d4f66);">
  <circle cx="120" cy="56" r="28" fill="#cbd5e1" opacity="0.22"/>
  <circle cx="120" cy="54" r="21" fill="#e2e8f0" opacity="0.85"/>
  <path d="M78 135 Q120 92 162 135" fill="#e2e8f0" opacity="0.78"/>
  <rect x="86" y="47" width="68" height="4" rx="2" fill="#1e293b" opacity="0.65"/>
  <text x="120" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#cbd5e1" letter-spacing="1.5">GERMAN INTELLIGENCE</text>
</svg>`;

const SVG_YALE = `
<svg viewBox="0 0 240 150" style="width:100%;height:100%;background:linear-gradient(135deg,#184e36,#2d7a56);">
  <circle cx="120" cy="56" r="28" fill="#d1fae5" opacity="0.22"/>
  <circle cx="120" cy="54" r="21" fill="#ecfdf5" opacity="0.88"/>
  <path d="M78 135 Q120 92 162 135" fill="#ecfdf5" opacity="0.8"/>
  <text x="120" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#bbf7d0" letter-spacing="1.5">U.S. OIL &amp; INTEL</text>
</svg>`;

window.SLIDES = [
  // ==================== SECTION 0: MASTER OVERVIEW ====================
  {
    section: "Overview & Guide",
    navTitle: "Title: Lawrence in Arabia",
    layout: "cover",
    kicker: "Cover",
    title: "Lawrence in Arabia",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    photo: {
      src: "assets/photos/lawrence_portrait.jpg",
      historical: true,
      tag: "Historical Photo (c. 1917–18)",
      caption: "T. E. Lawrence in Arab robes during the Arab Revolt. Full archival portrait."
    }
  },
  {
    section: "Overview & Guide",
    navTitle: "How to Read This Book",
    layout: "columns",
    kicker: "Reader's Compass",
    date: "Book Structure",
    title: "Why This Book Feels Complex — And How to Follow It",
    subtitle: "Scott Anderson weaves 4 parallel wartime lives across 18 chapters + Intro & Epilogue.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    cards: [
      {
        title: "The Core Premise",
        accent: "brass",
        beats: [
          { icon: "1", lead: "One Crumbling Empire", text: "The 600-year-old Ottoman Empire rules the Middle East in 1914 — and joins Germany in WWI." },
          { icon: "2", lead: "Four Outsiders", text: "A British archaeologist, German spy, Zionist scientist, and American oilman all operate in the same theater." },
          { icon: "3", lead: "Secret Betrayals", text: "While men fight in the desert, Britain & France secretly draw modern Middle East borders behind closed doors." }
        ]
      },
      {
        title: "How to Use This v2 Companion",
        accent: "lawrence",
        beats: [
          { icon: "★", lead: "Itemized Chapter Summaries", text: "Every chapter now includes a numbered, chronological event list closely following Scott Anderson's narrative." },
          { icon: "⇄", lead: "Color-Coded Threads", text: "Orange = Lawrence • Slate = Prüfer • Blue = Aaronsohn • Green = Yale • Crimson = Imperial/History." },
          { icon: "🗺", lead: "Top Bar Tools", text: "Filter any protagonist, open the Master Map (M), or view the 4-Lane Timeline (T) anytime." }
        ]
      }
    ],
    intersection: "Before reading a chapter, review its itemized event list to orient yourself; review it again afterward to lock in how the 4 parallel storylines connected."
  },
  {
    section: "Overview & Guide",
    navTitle: "Meet the 4 Protagonists",
    layout: "protagonists",
    kicker: "The Four Parallel Threads",
    date: "1914–1919",
    title: "Meet Scott Anderson's Four Protagonists",
    subtitle: "Every chapter jumps between these four outsiders — each chasing a different empire's dream.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    characters: [
      {
        track: "lawrence",
        name: "T. E. Lawrence",
        role: "Britain • Arab Revolt",
        photo: "assets/photos/lawrence_portrait.jpg",
        photoTag: "Historical Photo (1917)",
        start: "Eccentric Oxford archaeologist at Carchemish.",
        goal: "Defeat Ottomans & win Arab independence.",
        arc: "Map clerk → Desert guerrilla legend → Haunted by Britain's betrayal."
      },
      {
        track: "prufer",
        name: "Curt Prüfer",
        role: "Germany • Spymaster",
        svgPortrait: SVG_PRUFER,
        start: "Brilliant German Arabist & diplomat in Cairo.",
        goal: "Spark pan-Islamic Jihad to cut the Suez Canal.",
        arc: "Master manipulator → Sidelined by Berlin → Watches Ottoman defeat."
      },
      {
        track: "aaronsohn",
        name: "Aaron Aaronsohn",
        role: "Zionist • NILI Spy Ring",
        photo: "assets/photos/aaronsohn_portrait.jpg",
        photoTag: "Historical Photo (c. 1915)",
        start: "World-famous Jewish agronomist in Ottoman Palestine.",
        goal: "Help Britain win so Jews gain a homeland.",
        arc: "Locust fighter → Builds NILI spy ring → Loses sister Sarah, dies in 1919."
      },
      {
        track: "yale",
        name: "William Yale",
        role: "USA • Standard Oil & Intel",
        svgPortrait: SVG_YALE,
        start: "Young American aristocrat scouting Palestine for oil.",
        goal: "Report ground truth to Washington.",
        arc: "Oil scout → Sole U.S. agent in Cairo → Unheeded prophet of chaos."
      }
    ],
    historyNote: "Archival portraits are shown uncropped in full frame for Lawrence & Aaronsohn; Curt Prüfer & William Yale worked in deep shadow and are shown with styled dossier emblems."
  },
  {
    section: "Overview & Guide",
    navTitle: "Key Supporting Power Brokers",
    layout: "cast",
    kicker: "Cast of Power Brokers",
    date: "Allies, Rivals & Tyrants",
    title: "Key Figures Who Pull the Strings",
    subtitle: "Six major historical figures whose decisions repeatedly collide with our 4 protagonists.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    cards: [
      {
        title: "Emir Faisal & Sharif Hussein",
        tag: "Arab Leadership",
        accent: "lawrence",
        photo: "assets/photos/faisal_portrait.jpg",
        beats: [
          { icon: "•", lead: "Hussein", text: "Sharif of Mecca; launches the 1916 Arab Revolt expecting a pan-Arab kingdom." },
          { icon: "•", lead: "Faisal", text: "Hussein's charismatic son; becomes Lawrence's military & political partner." }
        ]
      },
      {
        title: "Djemal Pasha",
        tag: "Ottoman Tyrant",
        accent: "prufer",
        photo: "assets/photos/djemal_pasha.jpg",
        beats: [
          { icon: "•", lead: "Ruler of Syria", text: "One of the Ottoman 'Three Pashas'; ruthless military governor of Syria & Palestine." },
          { icon: "•", lead: "Impact", text: "Hangs Arab nationalists & terrorizes Jews — driving both Arabs & NILI toward Britain." }
        ]
      },
      {
        title: "Sykes, Picot & Allenby",
        tag: "Imperial Architects",
        accent: "history",
        photo: "assets/photos/mark_sykes.jpg",
        beats: [
          { icon: "•", lead: "Sykes & Picot", text: "British & French diplomats who secretly carve up the Middle East in 1916." },
          { icon: "•", lead: "Gen. Allenby", text: "British commander (1917–18) who uses both Lawrence & NILI intel to take Jerusalem & Damascus." }
        ]
      }
    ]
  },
  {
    section: "Overview & Guide",
    navTitle: "Master Theater Map (1914–18)",
    layout: "map-full",
    kicker: "Geography Made Simple",
    date: "1914–1918",
    title: "Where Everything Happens: The WWI Middle East",
    subtitle: "Think of the map as 3 vertical zones: British Egypt (West), Ottoman Levant & Syria (Center), Desert Arabia (East).",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    mapConfig: {
      highlight: ["cairo", "suez", "athlit", "jerusalem", "aqaba", "damascus", "medina", "mecca", "carchemish"],
      routes: ["hejaz", "aqaba_march", "nili_sea", "damascus_push"],
      title: "WWI Middle East — All Key Flashpoints"
    },
    cards: [
      {
        title: "The 3 Strategic Chokepoints",
        accent: "brass",
        beats: [
          { icon: "1", lead: "Suez Canal (Egypt)", text: "Britain's lifeline to India; Germany & Ottomans try to cut it." },
          { icon: "2", lead: "Hejaz Railway", text: "Single Ottoman rail line from Damascus to Medina — Lawrence's #1 guerrilla target." },
          { icon: "3", lead: "Damascus (Syria)", text: "The ultimate political prize in the 1918 race between Arab, British, and French ambitions." }
        ]
      },
      {
        title: "Where Each Protagonist Operates",
        accent: "aaronsohn",
        beats: [
          { icon: "L", lead: "Lawrence", text: "Carchemish → Cairo → Arabia (Jeddah, Yanbu, Wejh, Aqaba) → Damascus." },
          { icon: "P", lead: "Prüfer", text: "Cairo → Constantinople → Sinai/Syria with Djemal Pasha." },
          { icon: "A", lead: "Aaronsohn", text: "Athlit (Palestine coast) → London → Cairo." },
          { icon: "Y", lead: "Yale", text: "Jerusalem (Standard Oil) → Cairo (U.S. State Dept.)." }
        ]
      }
    ]
  },
  {
    section: "Overview & Guide",
    navTitle: "Parallel Storylines & Intersections",
    layout: "swimlane",
    kicker: "Master Timeline",
    date: "1914–1919",
    title: "How the Four Parallel Storylines Intersect",
    subtitle: "Gold vertical lines show the 4 major moments when separate threads collide and reshape history.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    intersection: "In 1914–15 they work separately; in 1916–17 their intel & battles collide in Cairo and Palestine; in 1919 all surviving threads converge at the Paris Peace Conference."
  },

  // ==================== PART I: INTRODUCTION & CHAPTERS 1–5 ====================
  {
    section: "Part I: Pre-War & Outbreak (Ch 1–5)",
    navTitle: "Intro & Ch 1: Itemized Events",
    layout: "itemized-summary",
    kicker: "Introduction & Chapter 1 • Playboys in the Holy Land",
    date: "1913 – Summer 1914",
    title: "Chapter 1: Complete Event-by-Event Summary",
    subtitle: "Setting the Ottoman powder keg and introducing Yale, Prüfer, and Aaronsohn.",
    tracks: ["yale", "prufer", "aaronsohn", "history"],
    events: [
      { track: "history", head: "Introduction: The Four Outsiders Thesis", text: "Anderson frames WWI in the Middle East not as a sideshow, but as the crucible where 4 low-level men helped redraw the modern world." },
      { track: "history", head: "The Crumbling Ottoman Empire ('Sick Man of Europe')", text: "Debt-ridden and weakened by the Balkan Wars, the Ottoman Empire is ruled by the nationalist 'Three Pashas' (Enver, Talaat, Djemal) who lean toward Germany." },
      { track: "yale", head: "William Yale Arrives in Jerusalem for Standard Oil", text: "A 26-year-old broke New York aristocrat, Yale accepts a secretive job scouting Ottoman Palestine for oil concessions while posing as a wealthy tourist." },
      { track: "yale", head: "Building the Secret Road to Kurnub", text: "Yale negotiates drilling leases in the Negev near the Dead Sea and builds a road for heavy rigs — inadvertently creating a route Ottoman troops will later use." },
      { track: "prufer", head: "Curt Prüfer's Double Life in Cairo", text: "Officially the German embassy's scholarly Oriental Secretary in British-controlled Cairo, Prüfer secretly recruits Egyptian nationalists and builds an anti-British spy web." },
      { track: "prufer", head: "Shepheard's Hotel Intrigue", text: "Prüfer charms Cairo high society while funneling intelligence to Berlin and plotting with exiled Egyptian Khedive Abbas Hilmi II." },
      { track: "aaronsohn", head: "Aaron Aaronsohn's Fame at Athlit", text: "A Romanian-born Jewish agronomist who discovered 'wild wheat' in Galilee, Aaronsohn runs a celebrated agricultural station at Athlit funded by American philanthropists." },
      { track: "aaronsohn", head: "Aaronsohn's Quiet Zionist Ambition", text: "Though respected by Ottoman officials, Aaronsohn secretly believes Ottoman rule is doomed and builds ties with young militant Zionists like Avshalom Feinberg." }
    ],
    photo: {
      src: "assets/photos/cairo_1914.jpg",
      historical: true,
      tag: "Historical Photo (Early 1900s)",
      caption: "Shepheard's Hotel in Cairo — the glamorous pre-war hub of British officials, German spies like Curt Prüfer, and imperial intrigue."
    },
    intersection: "None of the four protagonists have met yet — yet Yale and Aaronsohn work miles apart in Ottoman Palestine while Prüfer watches from Cairo."
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1–5)",
    navTitle: "Ch 2: A Very Unusual Type — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 2 • A Very Unusual Type",
    date: "1888–1910",
    title: "Chapter 2: Complete Event-by-Event Summary",
    subtitle: "The secret family shame and extreme self-forging that created T. E. Lawrence.",
    tracks: ["lawrence"],
    events: [
      { track: "lawrence", head: "The Hidden Illegitimacy", text: "Thomas Chapman, an Anglo-Irish baronet, abandons his wife and fortune to elope with his daughters' governess, Sarah Junner; they adopt the surname 'Lawrence' and raise five sons in secret shame." },
      { track: "lawrence", head: "Sarah's Guilt & Strict Asceticism", text: "Consumed by religious guilt, Lawrence's mother enforces harsh discipline; young 'Ned' develops emotional armor, physical stoicism, and deep discomfort with intimacy." },
      { track: "lawrence", head: "Early Obsession with Medieval Chivalry", text: "Short (5'5\") and bookish, Lawrence immerses himself in brass rubbings, Crusader history, and tales of solitary heroes redeeming a corrupt world." },
      { track: "lawrence", head: "Grueling Endurance Cycling Trips", text: "As a teenager, Lawrence cycles thousands of miles across France inspecting medieval castles on minimal food and sleep, training himself to conquer physical pain." },
      { track: "lawrence", head: "Oxford Eccentric & Mentor D. G. Hogarth", text: "At Jesus College, Oxford, he sleeps by day, reads by night, and catches the eye of archaeologist D. G. Hogarth (keeper of the Ashmolean Museum and future British intelligence chief)." },
      { track: "lawrence", head: "1909 Solo 1,100-Mile Walk Across Syria", text: "Ignoring warnings of bandits and fever, 20-year-old Lawrence hikes alone across Ottoman Syria and Palestine to research Crusader castles — falling in love with Arab hospitality and desert austerity." },
      { track: "lawrence", head: "First-Class Thesis & Invitation East", text: "His groundbreaking Oxford thesis earns top honors; Hogarth invites him to join a British Museum excavation in northern Syria — changing his life forever." }
    ],
    photo: {
      src: "assets/photos/lawrence_young.jpg",
      historical: true,
      tag: "Historical Photo (c. 1913)",
      caption: "Young T. E. Lawrence (right) with Leonard Woolley at the Carchemish dig in northern Syria, c. 1913."
    },
    historyNote: "Lawrence's illegitimacy remained a closely guarded secret during his lifetime; Anderson argues it explains why Lawrence always identified with underdogs and outsiders."
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1–5)",
    navTitle: "Ch 3: Another & Another Nice Thing — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 3 • Another and Another Nice Thing",
    date: "1911–1914",
    title: "Chapter 3: Complete Event-by-Event Summary",
    subtitle: "Lawrence's golden years at Carchemish, Dahoum, and his first covert British survey.",
    tracks: ["lawrence"],
    events: [
      { track: "lawrence", head: "Digging Ancient Hittite Carchemish", text: "Working on the Euphrates River under Hogarth and later Leonard Woolley, Lawrence oversees hundreds of Kurdish and Arab laborers and feels truly free for the first time." },
      { track: "lawrence", head: "Rejecting British Colonial Snobbery", text: "Lawrence learns fluent colloquial Arabic, wears local robes, settles tribal disputes fairly, and wins extraordinary personal devotion from local workmen." },
      { track: "lawrence", head: "Deep Bond with 'Dahoum' (Salim Ahmed)", text: "Lawrence forms an intense, lifelong attachment to a bright young Syrian water-boy, teaching him photography and even bringing him to visit Oxford in 1913." },
      { track: "lawrence", head: "Friction with German Railway Engineers", text: "Right beside Carchemish, German engineers build the Berlin-to-Baghdad Railway bridge; Lawrence spies on their construction and clashes sharply with their harsh treatment of Arab workers." },
      { track: "lawrence", head: "'Another and Another Nice Thing'", text: "Lawrence writes home that he wants to keep enjoying Syria until the money runs out, then drift to 'another and another nice thing' — completely uninterested in a conventional career." },
      { track: "lawrence", head: "Jan 1914: The Covert Sinai 'Archaeological' Survey", text: "British military intelligence hires Woolley and Lawrence as civilian cover for Capt. Stewart Newcombe to secretly map the Ottoman Sinai border." },
      { track: "lawrence", head: "Aqaba Reconnaissance & Intelligence Debut", text: "Lawrence rides down to Aqaba on the Red Sea, noting its geography and Turkish garrison — unaware he will conquer that exact port three years later." }
    ],
    intersection: "The 1914 Sinai survey puts Lawrence directly on British Military Intelligence's radar — preparing his entry into Cairo's spy war against Curt Prüfer."
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1–5)",
    navTitle: "Ch 3: Map — Carchemish & Sinai",
    layout: "split-map",
    kicker: "Chapter 3 • Geographic Context",
    date: "1911–1914",
    title: "Lawrence's Pre-War Footprint: Carchemish to Sinai",
    subtitle: "How three years of archaeology gave Lawrence priceless military knowledge of Syria & Sinai.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "Why Carchemish Mattered Later",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Language & Custom", text: "Fluency in Syrian Arabic and tribal etiquette later lets Lawrence operate inside Faisal's camp without interpreters." },
          { icon: "2", lead: "Anti-German & Anti-Ottoman Edge", text: "Watching German engineers and Ottoman officials abuse local Arabs fuels his desire to see the Arabs free." },
          { icon: "3", lead: "Sinai Maps", text: "His 1914 Sinai survey becomes Britain's primary intelligence map when war breaks out months later." }
        ]
      }
    ],
    mapConfig: {
      highlight: ["carchemish", "aleppo", "suez", "aqaba", "cairo"],
      routes: [],
      title: "Lawrence's 1911–1914 Path: Carchemish, Sinai & Aqaba"
    }
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1–5)",
    navTitle: "Ch 4: To the Last Million — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 4 • To the Last Million",
    date: "Aug 1914 – Feb 1915",
    title: "Chapter 4: Complete Event-by-Event Summary",
    subtitle: "WWI erupts, Ottomans declare Jihad, Prüfer raids the Suez Canal, and Lawrence lands in Cairo.",
    tracks: ["prufer", "lawrence", "history"],
    events: [
      { track: "history", head: "Aug 1914: Europe Goes to War & Kitchener's Warning", text: "While politicians expect victory by Christmas, British War Minister Lord Kitchener warns the war will last years and be fought 'to the last million' men." },
      { track: "history", head: "Nov 1914: Ottoman Empire Enters on Germany's Side", text: "Guided by Enver Pasha and German advisors, Constantinople joins the Central Powers and proclaims a global Islamic 'Jihad' against Britain, France, and Russia." },
      { track: "prufer", head: "Max von Oppenheim & Prüfer's Jihad Blueprint", text: "Expelled from Cairo when war breaks out, Curt Prüfer joins German orientalist Max von Oppenheim to weaponize Jihad and incite anti-British revolts in Egypt and India." },
      { track: "lawrence", head: "Lawrence Enters Cairo Intelligence (Dec 1914)", text: "Too short for infantry, Lawrence is commissioned into military intelligence under Gilbert Clayton in Cairo because of his Sinai maps and Syrian expertise." },
      { track: "lawrence", head: "The Unruly Junior Officer", text: "Lawrence refuses to salute, wears sloppy uniforms, corrects senior officers, and edits the daily intelligence digest while privately advocating an Arab uprising." },
      { track: "prufer", head: "Feb 1915: The Ottoman–German Suez Canal Offensive", text: "Prüfer helps Ottoman governor Djemal Pasha and German colonel Kress von Kressenstein haul pontoon boats across the Sinai Desert to assault the Suez Canal." },
      { track: "prufer", head: "Canal Raid Repulsed & Jihad Fizzles", text: "British and Indian troops spot the crossing and shred the attackers with artillery and warship fire; Egyptians refuse to rise up, humiliating Prüfer's grand Jihad theory." }
    ],
    photo: {
      src: "assets/photos/suez_canal_ww1.jpg",
      historical: true,
      tag: "Historical Photo (1915)",
      caption: "Allied troops near the Suez Canal in 1915, defending Britain's vital imperial artery against the Ottoman–German offensive."
    },
    statuses: [
      { track: "lawrence", loc: "Cairo", state: "Junior map/intel officer; impatient with brass." },
      { track: "prufer", loc: "Sinai / Syria", state: "Suez raid fails; pivots to espionage with Djemal." },
      { track: "aaronsohn", loc: "Athlit", state: "Cut off under harsh Ottoman wartime rule." },
      { track: "yale", loc: "Jerusalem", state: "Oil drilling frozen; observes Ottoman mobilization." }
    ]
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1–5)",
    navTitle: "Ch 5: A Despicable Mess — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 5 • A Despicable Mess",
    date: "1915",
    title: "Chapter 5: Complete Event-by-Event Summary",
    subtitle: "Gallipoli fails, Djemal Pasha terrorizes Syria, locusts hit Palestine, and NILI is born.",
    tracks: ["aaronsohn", "prufer", "lawrence", "yale"],
    events: [
      { track: "history", head: "The Gallipoli Catastrophe (1915)", text: "Churchill's gamble to knock Turkey out of the war at the Dardanelles degenerates into trench slaughter, costing over 250,000 Allied casualties and shattering British prestige." },
      { track: "lawrence", head: "Lawrence Loses Two Brothers", text: "Both of Lawrence's younger brothers (Frank and Will) are killed on the Western Front in 1915, hardening his fatalism and contempt for incompetent British generals." },
      { track: "prufer", head: "Djemal Pasha's Reign of Terror in Syria", text: "Smarting from the Suez defeat, Djemal Pasha crushes dissent across Syria and Palestine — hanging Arab nationalists, seizing food, and deporting foreign Jews — with Prüfer advising his intel apparatus." },
      { track: "aaronsohn", head: "The 1915 Biblical Locust Plague", text: "Billions of locusts strip Palestine bare; desperate to stop famine, Djemal Pasha appoints Aaron Aaronsohn head of the anti-locust commission — granting him rare military travel passes across all of Syria." },
      { track: "aaronsohn", head: "Witnessing the Armenian Genocide", text: "Traveling through Anatolia and Syria, Aaron and his sister Sarah witness mass Ottoman slaughters of Armenians — convincing them the Jewish community in Palestine faces the exact same fate." },
      { track: "aaronsohn", head: "Founding the NILI Spy Ring", text: "Aaronsohn, his siblings (Sarah, Alex), and firebrand Avshalom Feinberg decide the Ottomans must be destroyed; they begin mapping Turkish troop deployments to hand to Britain." },
      { track: "yale", head: "William Yale Watches the Collapse", text: "Still in Jerusalem for Standard Oil, Yale witnesses starvation, conscription, and Djemal's brutality — realizing Ottoman rule is disintegrating from within." }
    ],
    photo: {
      src: "assets/photos/djemal_pasha.jpg",
      historical: true,
      tag: "Historical Photo (c. 1915)",
      caption: "Djemal Pasha, Ottoman military governor of Syria & Palestine — his reign of terror pushed both Arab nationalists and Aaronsohn's NILI toward Britain."
    },
    intersection: "Djemal Pasha's brutality (backed by Prüfer's German network) backfires completely: it radicalizes Aaronsohn into launching NILI AND convinces Arab leaders that Ottoman rule is unlivable."
  },

  // ==================== PART II: BETRAYAL & REVOLT (CH 6–10) ====================
  {
    section: "Part II: Betrayal & Revolt (Ch 6–10)",
    navTitle: "Ch 6: The Keepers of Secrets — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 6 • The Keepers of Secrets",
    date: "Late 1915 – Spring 1916",
    title: "Chapter 6: Complete Event-by-Event Summary",
    subtitle: "Cairo's Arab Bureau clashes with India, NILI is rebuffed, and Lawrence's Kut bribery fails.",
    tracks: ["lawrence", "aaronsohn", "prufer"],
    events: [
      { track: "lawrence", head: "Creation of the 'Arab Bureau' in Cairo", text: "Gilbert Clayton and D. G. Hogarth establish a specialized intelligence unit in Cairo advocating an Arab revolt — sparking a bitter bureaucratic war with British India, which wants direct colonial control of Iraq." },
      { track: "aaronsohn", head: "Avshalom Feinberg's Risky Trip to Egypt", text: "Feinberg sneaks out of Palestine by ship to offer Aaronsohn's priceless Ottoman military intelligence to British Cairo — but snobbish British intelligence officers dismiss the amateur Zionist spies." },
      { track: "history", head: "The Siege of Kut (Mesopotamia)", text: "An entire British-Indian army of 13,000 men under Gen. Townshend is trapped and starving at Kut-al-Amara in Iraq, surrounded by Ottoman forces." },
      { track: "lawrence", head: "Lawrence & Aubrey Herbert's Secret Bribery Mission (Apr 1916)", text: "Desperate to avoid humiliation, London sends Lawrence and MP Aubrey Herbert to Iraq with £1 million (later £2 million) in gold to secretly bribe Ottoman commander Khalil Pasha to release the garrison." },
      { track: "lawrence", head: "Total Humiliation at Kut", text: "Khalil Pasha refuses the bribe; 13,000 British troops surrender (thousands die on Ottoman death marches). Lawrence returns to Cairo disgusted by British military incompetence." },
      { track: "prufer", head: "Prüfer's Counter-Espionage in Syria", text: "Operating from Jerusalem and Damascus, Prüfer tries to bribe Bedouin tribes to stay loyal to the Sultan while fighting growing Ottoman distrust of German officers." }
    ],
    intersection: "The double humiliations of Gallipoli and Kut leave Britain desperate for a victory in the East — finally forcing London to take Cairo's Arab Revolt plan seriously."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6–10)",
    navTitle: "Ch 7: Treachery — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 7 • Treachery",
    date: "Late 1915 – May 1916",
    title: "Chapter 7: Complete Event-by-Event Summary",
    subtitle: "Britain makes contradictory promises to Sharif Hussein and France while Djemal hangs Arab leaders.",
    tracks: ["lawrence", "history", "prufer"],
    events: [
      { track: "lawrence", head: "The McMahon–Hussein Correspondence (1915–16)", text: "British High Commissioner Sir Henry McMahon exchanges letters with Sharif Hussein of Mecca, promising British support for an independent Arab kingdom if Hussein revolts against the Ottomans." },
      { track: "history", head: "Deliberately Ambiguous Borders", text: "McMahon inserts vague carve-outs for 'districts west of Damascus' (Lebanon/Palestine) — leaving Hussein believing he was promised all of Greater Syria." },
      { track: "history", head: "Secret Negotiations: Sir Mark Sykes & François Georges-Picot", text: "Behind Hussein's back, aristocratic British MP Mark Sykes and French colonial diplomat Picot sit down with a map and grease pencils to partition the Ottoman Middle East." },
      { track: "history", head: "May 1916: The Sykes–Picot Agreement Signed", text: "France claims direct control of Lebanon/coastal Syria + Zone A (Damascus/Aleppo); Britain takes Iraq + Zone B (Jordan); Palestine is set aside as an international zone." },
      { track: "lawrence", head: "Lawrence Discovers the Betrayal", text: "Working in Cairo's intelligence hub, Lawrence learns of Sykes–Picot — sparking a lifelong moral conflict. He secretly bets that if Arabs liberate Damascus themselves, facts on the ground will void the treaty." },
      { track: "prufer", head: "May 6, 1916: Djemal Pasha's 'Martyrs' Day' Hangings", text: "Djemal publicly hangs 21 prominent Arab nationalists in Damascus and Beirut — terrifying Sharif Hussein's son Faisal (who is visiting Damascus) and convincing the Hashemites it is revolt or die." }
    ],
    photo: {
      src: "assets/photos/sykes_picot_map.jpg",
      historical: true,
      tag: "Historical Document (1916)",
      caption: "Original 1916 Sykes–Picot Agreement map signed by Mark Sykes and François Georges-Picot, dividing Ottoman lands into French (Blue) and British (Red) zones."
    },
    historyNote: "Sykes–Picot drew straight imperial lines across tribal, sectarian, and ethnic homelands — laying the geopolitical fault lines of modern Syria, Iraq, Lebanon, Jordan, and Israel/Palestine."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6–10)",
    navTitle: "Ch 7: Map — Triple-Promised Land",
    layout: "sykes-picot",
    kicker: "Chapter 7 • Visual Comparison",
    date: "1915–1917",
    title: "Visualizing the Deceit: Promises vs. Secret Lines",
    subtitle: "How Britain promised the exact same territory to three different parties.",
    tracks: ["lawrence", "aaronsohn", "history"],
    cards: [
      {
        title: "Promise #1: Arab Kingdom (1915)",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "McMahon–Hussein", text: "Promised Sharif Hussein an independent Arab state stretching across Arabia and Greater Syria." }
        ]
      },
      {
        title: "Promise #2: Imperial Carve-Up (1916)",
        accent: "history",
        beats: [
          { icon: "2", lead: "Sykes–Picot Pact", text: "Secretly handed Syria & Lebanon to France, Iraq & Jordan to Britain, and internationalized Palestine." }
        ]
      },
      {
        title: "Promise #3: Jewish Homeland (1917)",
        accent: "aaronsohn",
        beats: [
          { icon: "3", lead: "Balfour Declaration", text: "Coming in Ch 15 — Britain publicly backs a Jewish national home in Palestine, overlapping both earlier pledges." }
        ]
      }
    ]
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6–10)",
    navTitle: "Ch 8: The Battle Joined — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 8 • The Battle Joined",
    date: "June – Oct 1916",
    title: "Chapter 8: Complete Event-by-Event Summary",
    subtitle: "The Arab Revolt erupts in Mecca, stalls before Medina, and Lawrence sails to Jeddah.",
    tracks: ["lawrence", "aaronsohn"],
    events: [
      { track: "lawrence", head: "June 5, 1916: Sharif Hussein Fires the First Shot", text: "Fearing Ottoman arrest after Djemal's executions, Sharif Hussein launches the Arab Revolt in Mecca; Bedouin tribesmen quickly seize Mecca and the Red Sea port of Jeddah." },
      { track: "lawrence", head: "Immediate Stall at Medina", text: "Hussein's poorly armed tribesmen are blasted back by Ottoman artillery, machine guns, and airplanes at Medina — the revolt threatens to collapse within weeks." },
      { track: "lawrence", head: "Cairo Bureaucracy Paralysis", text: "British generals in Cairo view the Arab Revolt as a hopeless sideshow; French officers lobby to land European Christian troops in Arabia (which would destroy Hussein's Muslim legitimacy)." },
      { track: "aaronsohn", head: "Aaronsohn's Daring Escape to Europe (Summer 1916)", text: "Frustrated by British Cairo's indifference, Aaron Aaronsohn uses his locust-commission prestige to travel through Constantinople and Berlin to neutral Denmark — planning to sail straight to London." },
      { track: "lawrence", head: "Oct 1916: Lawrence Wangles Leave to Sail with Ronald Storrs", text: "Desperate to escape his Cairo desk, Lawrence persuades British diplomat Ronald Storrs to let him tag along on a Red Sea steamer to Jeddah." },
      { track: "lawrence", head: "Meeting Emir Abdullah in Jeddah", text: "Lawrence meets Hussein's second son, Abdullah — finding him charming and politically clever, but too soft and indecisive to lead a desert war." },
      { track: "lawrence", head: "Permission to Ride Inland to Faisal", text: "Pressing Abdullah hard, Lawrence wins rare permission for a Christian Briton to ride inland through the Hejaz mountains to inspect Hussein's third son, Emir Faisal." }
    ],
    photo: {
      src: "assets/photos/hussein_mecca.jpg",
      historical: true,
      tag: "Historical Photo (c. 1916)",
      caption: "Sharif Hussein bin Ali of Mecca — leader of the Hashemite dynasty who launched the Arab Revolt in June 1916."
    },
    intersection: "In the exact same month (Oct 1916), Lawrence sails south to find an Arab leader while Aaronsohn arrives in Britain to win London's backing for Zionism and NILI."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6–10)",
    navTitle: "Ch 9: The Man Who Would Be Kingmaker — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 9 • The Man Who Would Be Kingmaker",
    date: "Oct – Nov 1916",
    title: "Chapter 9: Complete Event-by-Event Summary",
    subtitle: "Lawrence finds his 'prophet' in Emir Faisal; Aaronsohn wins over London's spymasters.",
    tracks: ["lawrence", "aaronsohn"],
    events: [
      { track: "lawrence", head: "Oct 23, 1916: First Meeting with Faisal at Hamra (Wadi Safra)", text: "Riding deep into the Hejaz hills, Lawrence enters a mud-walled courtyard and locks eyes with tall, dignified Emir Faisal — immediately sensing he has found the charismatic leader the revolt needs." },
      { track: "lawrence", head: "Assessing the Fragile Arab Camp", text: "Faisal's tribesmen are brave but demoralized by Turkish bombers and artillery; Lawrence realizes they must never fight conventional pitched battles against Ottoman regulars." },
      { track: "lawrence", head: "Winning Over British Command in Cairo", text: "Returning to Egypt, junior Captain Lawrence bypasses protocol and delivers a dazzling intelligence report persuading Gen. Wingate and Gilbert Clayton to back Faisal with gold, rifles, and advisors." },
      { track: "lawrence", head: "Assigned as Faisal's Liaison Officer", text: "Despite protesting he is 'not a soldier,' Lawrence is ordered back to Arabia as Faisal's official British advisor — stepping into the role of kingmaker." },
      { track: "aaronsohn", head: "Aaronsohn Arrested in Britain as a Suspected Spy", text: "When Aaronsohn's Danish ship docks in England, Scotland Yard's Sir Basil Thomson detains him — suspecting this German-speaking Ottoman subject is a German plant." },
      { track: "aaronsohn", head: "Aaronsohn's Intelligence Dazzles London", text: "During interrogation, Aaronsohn rattles off exact Ottoman troop numbers, railway bottlenecks, and Djemal's weaknesses — stunning British War Office chiefs and Sir Mark Sykes." },
      { track: "aaronsohn", head: "NILI Officially Activated", text: "London dispatches Aaronsohn to Cairo with high-level credentials, ordering reluctant Cairo intelligence officers to support his Palestine spy network." }
    ],
    photo: {
      src: "assets/photos/faisal_portrait.jpg",
      historical: true,
      tag: "Historical Photo (c. 1918–19)",
      caption: "Emir Faisal ibn Hussein — Lawrence recognized him at Wadi Safra as the one Hashemite prince capable of uniting fractious Arab tribes."
    },
    intersection: "Within weeks of each other in Nov 1916, both Lawrence and Aaronsohn secure official British backing — launching two rival liberation projects funded by the same empire."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6–10)",
    navTitle: "Ch 10: Neatly in the Void — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 10 • Neatly in the Void",
    date: "Dec 1916 – Jan 1917",
    title: "Chapter 10: Complete Event-by-Event Summary",
    subtitle: "The revolt nearly dies at Yanbu before Lawrence invents desert guerrilla doctrine and takes Wejh.",
    tracks: ["lawrence"],
    events: [
      { track: "lawrence", head: "Dec 1916: Ottoman Offensive Pushes Faisal to Yanbu", text: "Turkish troops storm out of Medina, routing Arab defenses and pinning Faisal's entire army against the Red Sea coast at Yanbu." },
      { track: "lawrence", head: "Royal Navy Saves the Revolt", text: "At Lawrence's urgent signal, five British warships anchor off Yanbu — their massive searchlights and naval guns deter the Ottoman night assault, saving the rebellion." },
      { track: "lawrence", head: "Faisal Gifts Lawrence White Sherifian Robes", text: "To help Lawrence blend in and earn Bedouin trust, Faisal dresses him in silk Meccan robes and gold headrope — the iconic 'El Aurens' persona is born." },
      { track: "lawrence", head: "The Strategic Epiphany: Bypass Medina", text: "Lawrence realizes taking Medina would be a trap (freeing 15,000 Turks to fight elsewhere). Instead, leave them trapped at the end of a fragile 800-mile railway." },
      { track: "lawrence", head: "Guerrilla Warfare 'Like a Gas'", text: "Instead of holding ground, Arab camel teams will strike Ottoman rails, bridges, and supply trains — 'an influence, an idea, a thing invulnerable, intangible, without front or back.'" },
      { track: "lawrence", head: "Jan 1917: 200-Mile Coastal March to Capture Wejh", text: "Faisal and Lawrence march 10,000 tribesmen north to seize the Red Sea port of Wejh (assisted by Royal Navy bombardment) — threatening the Ottoman rear and shifting momentum." }
    ],
    historyNote: "Lawrence's 'irregular warfare' doctrine — avoiding decisive battles while bleeding an occupying army's logistics — became one of the most influential military theories of the 20th century."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6–10)",
    navTitle: "Ch 10: Map — Bypassing Medina to Wejh",
    layout: "split-map",
    kicker: "Chapter 10 • Strategic Map",
    date: "Oct 1916 – Jan 1917",
    title: "How the Arab Revolt Survived & Shifted North",
    subtitle: "From Jeddah → Yanbu → Wejh: trapping the Ottoman garrison inside Medina.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "Why Taking Wejh Changed Everything",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Flanking Threat", text: "With Faisal based 200 miles north at Wejh, the Ottomans can no longer march south to retake Mecca." },
          { icon: "2", lead: "Railway Vulnerability", text: "Every Ottoman soldier in Medina now depends on a single, easily dynamited Hejaz Railway track." },
          { icon: "3", lead: "Tribal Momentum", text: "Northern Bedouin tribes begin flocking to Faisal's banner — including the fierce Howeitat." }
        ]
      }
    ],
    mapConfig: {
      highlight: ["jeddah", "yanbu", "medina", "wejh"],
      routes: ["hejaz", "red_sea_voyage"],
      title: "Ch 8–10: Bypassing Medina to Take Wejh"
    }
  },

  // ==================== PART III: AQABA, NILI & DECEIT (CH 11–15) ====================
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11–15)",
    navTitle: "Ch 11: A Mist of Deceits — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 11 • A Mist of Deceits",
    date: "Jan – Apr 1917",
    title: "Chapter 11: Complete Event-by-Event Summary",
    subtitle: "Avshalom Feinberg is killed, Sarah Aaronsohn takes over NILI, and Lawrence's guilt deepens.",
    tracks: ["aaronsohn", "lawrence", "prufer"],
    events: [
      { track: "aaronsohn", head: "Jan 1917: Avshalom Feinberg Killed Crossing Sinai", text: "Walking barefoot across the Sinai desert disguised as a Bedouin to re-establish contact with British lines, Feinberg is ambushed and shot dead by tribesmen near Rafah." },
      { track: "aaronsohn", head: "Sarah Aaronsohn Takes Command of NILI", text: "Refusing to stay safe in Cairo after Feinberg's death, Aaron's fearless 27-year-old sister Sarah returns to Athlit and takes over daily operations of the Palestine spy ring." },
      { track: "aaronsohn", head: "Nighttime Spy Ship Pickups at Athlit", text: "British steamer 'Menahem' creeps up to Athlit beach on moonless nights; NILI agents swim out with waterproof tubes packed with Ottoman troop positions, battery maps, and supply data." },
      { track: "lawrence", head: "March 1917: Lawrence's Fever & Epiphany at Wadi Ais", text: "Riding to Emir Abdullah's camp at Wadi Ais, Lawrence collapses with dysentery and fever — lying in his tent for days, he fully crystallizes his guerrilla theory and begins blowing up Hejaz Railway tracks." },
      { track: "lawrence", head: "First Forced Execution (Hamed the Moor)", text: "To stop a tribal blood feud that threatens to tear the Arab column apart, Lawrence personally executes a Moroccan murderer — haunting him with the realization of the brutal power he now wields." },
      { track: "lawrence", head: "The Agony of Lying to Faisal", text: "Knowing Sykes–Picot intends to hand Syria to France, Lawrence feels trapped in a 'mist of deceits,' encouraging Faisal's men to die for freedom while concealing Britain's secret treaty." }
    ],
    photo: {
      src: "assets/photos/sarah_aaronsohn.jpg",
      historical: true,
      tag: "Historical Photo (1916)",
      caption: "Avshalom Feinberg and Sarah Aaronsohn (1916) — the courageous core of the NILI espionage ring behind Ottoman lines."
    },
    intersection: "Aaronsohn is now in Cairo delivering intelligence to the exact same British intelligence headquarters (under Gilbert Clayton) that directs Lawrence!"
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11–15)",
    navTitle: "Ch 12: The Audacity of the Arabs — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 12 • The Audacity of the Arabs",
    date: "Spring 1917",
    title: "Chapter 12: Complete Event-by-Event Summary",
    subtitle: "Britain stalls at Gaza, France eyes Arabia, and Lawrence recruits Auda abu Tayi for Aqaba.",
    tracks: ["lawrence", "history"],
    events: [
      { track: "history", head: "First & Second Battles of Gaza Fail (Mar–Apr 1917)", text: "British Gen. Archibald Murray launches two disastrous frontal assaults on Ottoman lines at Gaza — losing thousands of men and leaving the Palestine front deadlocked." },
      { track: "lawrence", head: "French Colonial Pressure Mounts", text: "French liaison Col. Édouard Brémond pushes to keep the Arab Revolt small and confined to Arabia so France can claim Syria unopposed after the war." },
      { track: "lawrence", head: "Conceiving the 'Impossible' Land Strike on Aqaba", text: "Lawrence realizes the fortified Red Sea port of Aqaba has giant coastal guns pointing ONLY out to sea — nobody has guarded its rear because of the 'impassable' Nefud Desert." },
      { track: "lawrence", head: "Enter Auda abu Tayi at Wejh", text: "Auda abu Tayi — legendary, scarred chieftain of the eastern Howeitat tribe, veteran of 75 raids — rides into Faisal's camp at Wejh. Lawrence and Faisal dazzle him with vision, honor, and gold." },
      { track: "lawrence", head: "Going Rogue Without British Approval", text: "Knowing British HQ would forbid such a reckless inland march, Lawrence tells NO ONE in Cairo; on May 9, 1917, he, Auda, Sherif Nasir, and ~45 riders slip quietly out of Wejh into the desert." },
      { track: "lawrence", head: "The Unofficial Objective", text: "By taking Aqaba from the north, Lawrence aims both to save Britain's stalled Palestine campaign AND plant Faisal's Arab flag on Syria's doorstep before France can intervene." }
    ],
    photo: {
      src: "assets/photos/auda_abu_tayi.jpg",
      historical: true,
      tag: "Historical Photo (1917)",
      caption: "Auda abu Tayi, legendary Howeitat Bedouin chieftain photographed at Aqaba in 1917 — key partner in the raid."
    }
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11–15)",
    navTitle: "Ch 13: Aqaba — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 13 • Aqaba",
    date: "May – July 1917",
    title: "Chapter 13: Complete Event-by-Event Summary",
    subtitle: "The 600-mile Nefud Desert crossing, Gasim's rescue, Aba el Lissan, and the fall of Aqaba.",
    tracks: ["lawrence"],
    events: [
      { track: "lawrence", head: "Surviving the Scorching Nefud Desert", text: "The small band crosses blistering 120°F lava flats and waterless dunes; venomous horned vipers kill riders in their sleep and camels drop from exhaustion." },
      { track: "lawrence", head: "Rescuing Gasim Alone", text: "When a quarrelsome tribesman named Gasim falls off his camel and is left to die, Lawrence rides back alone into the burning waste and brings him back — cementing his mythic status among Bedouins." },
      { track: "lawrence", head: "Recruiting in Wadi Sirhan & Secret Solo Ride North", text: "At Auda's tribal grazing grounds in Wadi Sirhan, hundreds of Howeitat warriors join. Lawrence vanishes for two weeks on a daring solo recon ride deep behind Turkish lines near Damascus to stir Syrian tribes." },
      { track: "lawrence", head: "July 2, 1917: Battle of Aba el Lissan", text: "Outnumbering an Ottoman battalion blocking the mountain pass to Aqaba, Auda leads a thunderous camel charge; Lawrence accidentally shoots his own camel in the head mid-charge, yet the Turks are routed (300 killed, 160 captured)." },
      { track: "lawrence", head: "July 6, 1917: Aqaba Surrenders Without Firing a Shot", text: "Riding down Wadi Itm toward the sea, the Arab force accepts the surrender of Aqaba's stunned Ottoman garrison — their seaward guns useless against a land attack." },
      { track: "lawrence", head: "Lawrence's 49-Hour Camel Dash Across Sinai", text: "With 700 starving prisoners and no food at Aqaba, Lawrence rides 150 miles across the Sinai in 49 hours to Suez, walks barefoot in Arab robes into Cairo HQ, and announces: 'Aqaba is ours.'" }
    ],
    photo: {
      src: "assets/photos/arab_revolt_aqaba.jpg",
      historical: true,
      tag: "Historical Photo (1917)",
      caption: "T. E. Lawrence on camel during the 1917 desert campaign — the surprise capture of Aqaba made him a wartime legend."
    },
    intersection: "Aqaba transforms the Arab Revolt from a sideshow into the right wing of General Allenby's Palestine army — linking Lawrence directly to the same front where Aaronsohn's NILI spies operate."
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11–15)",
    navTitle: "Ch 13: Map — The 600-Mile Aqaba Arc",
    layout: "split-map",
    kicker: "Chapter 13 • Campaign Map",
    date: "May – July 1917",
    title: "The 600-Mile Nefud Desert Arc to Aqaba",
    subtitle: "Why the Ottomans never saw the attack coming — and why Aqaba transformed WWI in the East.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "Tactical Masterstroke",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Wide Desert Loop", text: "Instead of marching straight up the guarded Red Sea coast, Lawrence & Auda swing 600 miles inland through the Nefud Desert." },
          { icon: "2", lead: "Total Surprise", text: "Attacking from the interior renders Aqaba's coastal artillery completely useless." },
          { icon: "3", lead: "New Supply Lifeline", text: "Royal Navy ships immediately pour gold, rifles, and food into Aqaba, turning it into Faisal's springboard to Syria." }
        ]
      }
    ],
    mapConfig: {
      highlight: ["wejh", "aqaba", "suez", "cairo"],
      routes: ["aqaba_march", "hejaz"],
      title: "The 600-Mile Nefud Desert Arc to Aqaba (1917)"
    }
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11–15)",
    navTitle: "Ch 14: Hubris — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 14 • Hubris",
    date: "Summer – Autumn 1917",
    title: "Chapter 14: Complete Event-by-Event Summary",
    subtitle: "Allenby backs Lawrence, William Yale becomes America's sole spy in Cairo, and NILI powers Beersheba.",
    tracks: ["yale", "aaronsohn", "lawrence", "prufer"],
    events: [
      { track: "lawrence", head: "General Edmund Allenby Takes Command in Cairo", text: "Replacing the timid Murray, towering 'Bull' Allenby meets barefoot Lawrence in Arab robes, immediately grasps Aqaba's value, and grants Lawrence £200,000 in gold and full operational freedom." },
      { track: "yale", head: "William Yale Appointed Sole U.S. Intelligence Agent", text: "After America enters WWI (April 1917), the State Department hires William Yale as its only intelligence officer in the Middle East; he arrives in Cairo as an official observer." },
      { track: "yale", head: "Yale Uncovers Allied Imperial Hypocrisy", text: "British officials politely stonewall Yale, but he quickly learns of Sykes–Picot and realizes Britain & France plan to carve up the region in defiance of President Wilson's self-determination ideals." },
      { track: "aaronsohn", head: "NILI Delivers the Beersheba Intelligence Coup", text: "Sarah Aaronsohn's spies map every Ottoman trench, water well, and rail timetable around Beersheba — proving to Allenby that the eastern desert flank is lightly defended." },
      { track: "aaronsohn", head: "Oct 31, 1917: Allenby Smashes the Gaza–Beersheba Line", text: "Armed with NILI intel (plus the famous 'haversack ruse' deception), Allenby's cavalry charges and captures Beersheba's intact water wells — cracking Ottoman Palestine wide open." },
      { track: "lawrence", head: "Lawrence's Train-Busting Spree & Rising Hubris", text: "Flush with gold and fame, Lawrence dynamites Hejaz trains (including Hallat Ammar) — growing addicted to danger while ignoring his deepening exhaustion and moral dread." },
      { track: "prufer", head: "Curt Prüfer Sidelined in Berlin", text: "With Ottoman power fracturing and German generals taking direct control, Prüfer is pushed to the sidelines as his grand Jihad dream collapses." }
    ],
    intersection: "Peak 1917 Convergence: Lawrence (east flank), Aaronsohn/NILI (behind Ottoman lines), and William Yale (Cairo observer) all converge around Allenby's Palestine offensive."
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11–15)",
    navTitle: "Ch 15: Gathering to the Flame — Itemized Events (1/2)",
    layout: "itemized-summary",
    kicker: "Chapter 15 • The Gathering of People to the Flame (1 of 2)",
    date: "Sept – Nov 1917",
    title: "Chapter 15 (Part A): NILI Destroyed & Balfour Declaration",
    subtitle: "A stray carrier pigeon dooms Sarah Aaronsohn while London issues Promise #3.",
    tracks: ["aaronsohn", "history", "yale"],
    events: [
      { track: "aaronsohn", head: "Sept 1917: A Stray Carrier Pigeon Exposes NILI", text: "Exhausted from flight, a NILI homing pigeon lands in the courtyard of an Ottoman governor in Caesarea with a coded message strapped to its leg; Turks crack the ring's location." },
      { track: "aaronsohn", head: "Oct 1917: Ottomans Surround Zichron Yaakov", text: "Turkish troops seal off the Aaronsohn family village; Sarah refuses to escape on a waiting British ship so her elderly father and neighbors won't be executed in reprisal." },
      { track: "aaronsohn", head: "Sarah Aaronsohn's Torture & Martyrdom", text: "For three days Ottoman interrogators beat, whip, and burn Sarah without extracting a single name; allowed to wash in her bathroom, she retrieves a hidden pistol and shoots herself, dying days later." },
      { track: "aaronsohn", head: "Aaron Aaronsohn Devastated in London", text: "Hearing of Sarah's horrific death while lobbying in London, Aaron is shattered — throwing himself furiously into diplomatic work for a Jewish homeland." },
      { track: "history", head: "Nov 2, 1917: The Balfour Declaration Issued", text: "Driven by Chaim Weizmann's diplomacy, NILI's wartime value, and Britain's desire to keep France out of Palestine, London publicly pledges 'a national home for the Jewish people' in Palestine." },
      { track: "yale", head: "William Yale's Prophetic Warning to Washington", text: "From Cairo, Yale cables the State Department warning that Britain's contradictory promises to Arabs, French, and Zionists will ignite generations of violent conflict." }
    ],
    historyNote: "Within 24 months, Britain had promised the same land to Arabs (McMahon 1915), carved it with France (Sykes–Picot 1916), and pledged it to Zionists (Balfour 1917)."
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11–15)",
    navTitle: "Ch 15: Gathering to the Flame — Itemized Events (2/2)",
    layout: "itemized-summary",
    kicker: "Chapter 15 • The Gathering of People to the Flame (2 of 2)",
    date: "Nov 1917",
    title: "Chapter 15 (Part B): Yarmuk Failure & The Trauma at Deraa",
    subtitle: "Lawrence's daring bridge raid fails, leading to his capture and psychological shattering at Deraa.",
    tracks: ["lawrence"],
    events: [
      { track: "lawrence", head: "Allenby's High-Stakes Request: Blow the Yarmuk Bridges", text: "To trap retreating Ottoman armies as Allenby advances on Jerusalem, Allenby asks Lawrence to ride 400 miles north and dynamite the massive Yarmuk River railway bridges." },
      { track: "lawrence", head: "Betrayal & Failure at Tell el Shehab (Nov 7, 1917)", text: "An informant alerts the Turks; a nervous Arab fighter drops a rifle in the dark, triggering Turkish machine guns. The raiders dump their explosives and flee empty-handed." },
      { track: "lawrence", head: "Desperate Train Ambush at Minifer", text: "Refusing to return defeated, Lawrence detonates a mine under an Ottoman troop train — surviving point-blank fire (a bullet grazes his hip) only to find Djemal Pasha himself was aboard!" },
      { track: "lawrence", head: "Nov 20, 1917: Sneaking Into Deraa in Disguise", text: "Obsessed with scouting the strategic rail junction of Deraa, Lawrence disguises himself as a light-skinned Circassian peasant and walks straight into the Ottoman garrison town." },
      { track: "lawrence", head: "Captured, Whipped & Assaulted by Hajim Bey", text: "Arrested as a Turkish army deserter, Lawrence is brought before the local governor, Hajim Bey; when Lawrence resists his sexual advances, guards brutally whip, kick, and assault him through the night." },
      { track: "lawrence", head: "Permanent Psychological Fracture", text: "Lawrence escapes at dawn, but Anderson emphasizes that Deraa breaks something inside him forever — replacing chivalric idealism with numbness, self-loathing, and ruthless wartime fury." }
    ],
    photo: {
      src: "assets/photos/hejaz_railway.jpg",
      historical: true,
      tag: "Historical Photo (1916–18)",
      caption: "Arab Revolt operations along the Hejaz Railway — guerrilla demolitions pinned down thousands of Ottoman troops across the desert."
    }
  },

  // ==================== PART IV: ENDGAME, DAMASCUS & EPILOGUE (CH 16–18 + EPILOGUE) ====================
  {
    section: "Part IV: Endgame & Paris (Ch 16–18)",
    navTitle: "Ch 16: Gathering Fury — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 16 • The Gathering Fury That Ended the War",
    date: "Dec 1917 – Spring 1918",
    title: "Chapter 16: Complete Event-by-Event Summary",
    subtitle: "Jerusalem falls, the Bolsheviks leak Sykes–Picot, Tafila is won, and Lowell Thomas films a myth.",
    tracks: ["lawrence", "prufer", "aaronsohn", "history"],
    events: [
      { track: "lawrence", head: "Dec 11, 1917: General Allenby Enters Jerusalem on Foot", text: "In a deliberately humble contrast to Kaiser Wilhelm's 1898 entry, Allenby walks through Jaffa Gate — with a still-traumatized T. E. Lawrence marching in his official honor guard." },
      { track: "history", head: "The Bolsheviks Leak Sykes–Picot to the World", text: "Russia's new Communist government publishes the Tsar's secret treaties — exposing Sykes–Picot publicly. Ottoman Turks gleefully print copies and send them to Emir Faisal to split the Allies." },
      { track: "lawrence", head: "Faisal's Anguish & Lawrence's Reassurance", text: "Confronted with proof of European treachery, Faisal briefly considers a separate Ottoman peace; Lawrence persuades him that only conquering Damascus first can force Britain to honor its word." },
      { track: "lawrence", head: "Jan 1918: Battle of Tafila", text: "In freezing winter rain in southern Jordan, Lawrence fights a textbook conventional battle, routing an Ottoman regiment and winning the Distinguished Service Order — while feeling sickened by the carnage." },
      { track: "lawrence", head: "March 1918: Enter American Showman Lowell Thomas", text: "In Jerusalem, journalist Lowell Thomas spots a mysterious blond Englishman in Bedouin robes; he follows Lawrence to Aqaba, shooting photos and film that will turn Lawrence into a global superstar." },
      { track: "prufer", head: "Curt Prüfer's War Fades Out", text: "Recalled to a starving, collapsing Germany, Prüfer watches the Ottoman Empire crumble — his four-year quest to ignite the Islamic world ends in complete defeat." }
    ],
    photo: {
      src: "assets/photos/allenby_jerusalem.jpg",
      historical: true,
      tag: "Historical Photo (1917)",
      caption: "General Edmund Allenby — his December 1917 entry into Jerusalem marked the decisive turning point of the Palestine campaign."
    }
  },
  {
    section: "Part IV: Endgame & Paris (Ch 16–18)",
    navTitle: "Ch 17: Solitary Pursuits — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 17 • Solitary Pursuits",
    date: "Spring – Sept 1918",
    title: "Chapter 17: Complete Event-by-Event Summary",
    subtitle: "Yale's ignored warnings, Cairo debates with Aaronsohn, Megiddo, and the Tafas massacre.",
    tracks: ["yale", "lawrence", "aaronsohn"],
    events: [
      { track: "yale", head: "William Yale's Lonely Vigils in Cairo", text: "Isolated as America's sole agent in Egypt, Yale compiles razor-sharp weekly intelligence reports exposing British & French imperial maneuvering and growing Arab fury." },
      { track: "yale", head: "Ignored by Washington", text: "Consumed by the Western Front, U.S. State Department officials barely read Yale's dispatches — leaving President Wilson blindsided when he arrives in Paris." },
      { track: "aaronsohn", head: "Yale & Aaronsohn Clash Over Palestine's Future", text: "Meeting in Cairo, Yale admires Aaronsohn's brilliance but warns him that imposing a Jewish state without Arab consent will spark endless bloodshed; Aaronsohn insists Jews have no other choice." },
      { track: "lawrence", head: "Lawrence Learns of Dahoum's Death", text: "Lawrence receives devastating word that his beloved Syrian friend from Carchemish, Dahoum, has died of typhus — removing his last personal anchor of joy." },
      { track: "lawrence", head: "Sept 19, 1918: Battle of Megiddo & Deraa Cut Off", text: "Allenby unleashes his knockout offensive across Palestine; Lawrence's Arab raiders blow all three railway lines around Deraa, severing Ottoman communications and triggering total Turkish collapse." },
      { track: "lawrence", head: "Sept 27, 1918: The Tafas Massacre", text: "Entering the Syrian village of Tafas, Lawrence finds women and children butchered by retreating Turks; snapping completely, he orders 'no prisoners' — slaughtering an entire fleeing Turkish column." }
    ],
    intersection: "Yale and Aaronsohn directly debate Palestine's future in Cairo while Lawrence's northern army races Allenby's cavalry toward Damascus."
  },
  {
    section: "Part IV: Endgame & Paris (Ch 16–18)",
    navTitle: "Ch 18: Damascus — Itemized Events",
    layout: "itemized-summary",
    kicker: "Chapter 18 • Damascus",
    date: "Oct 1–4, 1918",
    title: "Chapter 18: Complete Event-by-Event Summary",
    subtitle: "The race into Damascus, 72 hours of chaos, and Allenby's devastating bombshell at Victoria Hotel.",
    tracks: ["lawrence", "history"],
    events: [
      { track: "lawrence", head: "Oct 1, 1918: Entering Damascus", text: "Australian cavalry reaches the outskirts first, but Allenby honors politics by letting Faisal's Arab fighters ride triumphantly into Damascus to wild cheering." },
      { track: "lawrence", head: "Factional Chaos & Coup Attempt", text: "With Ottoman authority vanished, rival Algerian brothers (the Abd el-Kaders) seize the town hall; Lawrence confronts them, installs Faisal's loyalists, and narrowly prevents civil war." },
      { track: "lawrence", head: "72 Sleepless Hours Running a Dying City", text: "For three days Lawrence acts as de facto mayor — restoring water, power, police, and fire brigades while confronting a nightmarish Turkish military hospital overflowing with dying prisoners." },
      { track: "lawrence", head: "Oct 3, 1918: Allenby's Bombshell at the Victoria Hotel", text: "Allenby arrives in Damascus and summons Faisal and Lawrence. Bluntly, Allenby informs Faisal that under Sykes–Picot, France will take Lebanon/coastal Syria and Faisal must accept French 'advisors.'" },
      { track: "lawrence", head: "Faisal's Fury & Lawrence's Guilt", text: "Stunned and betrayed, Faisal refuses French control. Lawrence realizes his two-year gamble to outrun Sykes–Picot has failed — and he was the instrument of Britain's deceit." },
      { track: "lawrence", head: "Oct 4, 1918: Lawrence Walks Away Forever", text: "Emotionally shattered, Lawrence asks Allenby for leave to return to England; the next morning he drives out of Damascus, leaving Arabia and the desert war behind forever." }
    ],
    photo: {
      src: "assets/photos/damascus_1918.jpg",
      historical: true,
      tag: "Historical Photo (Oct 1918)",
      caption: "T. E. Lawrence on the balcony of the Victoria Hotel in Damascus, October 1918 — moments before departing Arabia forever."
    }
  },
  {
    section: "Part IV: Endgame & Paris (Ch 16–18)",
    navTitle: "Ch 18: Map — Final Push to Damascus",
    layout: "split-map",
    kicker: "Chapter 18 • Campaign Map",
    date: "1917–1918",
    title: "The Final Convergence on Damascus (Oct 1918)",
    subtitle: "Allenby's army advances up the Palestine coast while Lawrence's Arabs race up the desert rail line.",
    tracks: ["lawrence", "aaronsohn", "yale"],
    cards: [
      {
        title: "Two Armies, One Prize",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Western Axis (Green)", text: "Allenby breaks Beersheba (with NILI intel), captures Jerusalem (Dec 1917), smashes Megiddo (Sept 1918), and drives on Damascus." },
          { icon: "2", lead: "Eastern Axis (Orange)", text: "Lawrence & Faisal advance from Aqaba → Tafila → Deraa → Damascus, cutting Ottoman rail retreat." },
          { icon: "3", lead: "Political Collision", text: "Military victory cannot erase the secret 1916 Sykes–Picot lines waiting in Paris." }
        ]
      }
    ],
    mapConfig: {
      highlight: ["aqaba", "beersheba", "jerusalem", "deraa", "damascus"],
      routes: ["damascus_push", "hejaz"],
      title: "1918 Final Push: Beersheba & Aqaba to Damascus"
    }
  },
  {
    section: "Part IV: Endgame & Paris (Ch 16–18)",
    navTitle: "Epilogue: Paris (1919) — Itemized Events",
    layout: "itemized-summary",
    kicker: "Epilogue: Paris",
    date: "1919 & Aftermath",
    title: "Epilogue: Paris Peace Conference & Redrawing the Map",
    subtitle: "All surviving threads collide at Versailles as Britain and France seal the modern Middle East.",
    tracks: ["lawrence", "aaronsohn", "yale", "history"],
    events: [
      { track: "lawrence", head: "Lawrence & Faisal Lobby Versailles in Arab Robes", text: "Acting as Faisal's translator and strategist at the 1919 Paris Peace Conference, Lawrence fights desperately for Arab independence — even brokering a brief Faisal–Weizmann cooperation pact." },
      { track: "history", head: "Britain Trades Syria to France", text: "Prime Minister Lloyd George cuts a cold deal with France's Clemenceau: Britain gets Iraq (with Mosul's oil) and Palestine, while France gets a free hand to take Syria and Lebanon." },
      { track: "aaronsohn", head: "May 15, 1919: Aaron Aaronsohn Vanishes Over the English Channel", text: "After fiercely advising the Zionist delegation in Paris, Aaronsohn boards a small British military plane in thick fog for London — the aircraft disappears without a trace." },
      { track: "yale", head: "William Yale & The Ignored King–Crane Commission", text: "President Wilson sends the King–Crane Commission (with Yale as advisor) to survey Syrians & Palestinians; locals overwhelmingly reject French & British mandates — Paris buries the report." },
      { track: "history", head: "1920: France Crushes Faisal's Kingdom by Force", text: "French troops invade Damascus and topple Faisal; Britain later installs Faisal as King of Iraq and his brother Abdullah as ruler of newly invented Transjordan." },
      { track: "lawrence", head: "Fame, Flight & Tragedy", text: "Lowell Thomas's sold-out shows make Lawrence the most famous man in Britain; horrified by fame and guilt, Lawrence writes 'Seven Pillars of Wisdom,' hides in the RAF under fake names, and dies in a 1935 motorcycle crash." }
    ],
    photo: {
      src: "assets/photos/paris_peace_faisal.jpg",
      historical: true,
      tag: "Historical Photo (1919)",
      caption: "Emir Faisal ibn Hussein at the 1919 Paris Peace Conference (Versailles) — where he and T. E. Lawrence lobbied unsuccessfully for Arab independence."
    },
    historyNote: "In 1920–22, the League of Nations formalized the French (Syria, Lebanon) and British (Iraq, Palestine, Transjordan) mandates — creating the borders and conflicts that still define the Middle East."
  },

  // ==================== CLOSING SYNTHESIS: CHARACTER ARCS ====================
  {
    section: "Summary & Character Arcs",
    navTitle: "Complete Character Arcs (All 4)",
    layout: "arcs",
    kicker: "Full Story Arcs",
    date: "1914 → 1919 → Aftermath",
    title: "How All Four Protagonists Transformed",
    subtitle: "Compare every protagonist's journey from pre-war outsider to postwar legacy.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    arcs: [
      {
        track: "lawrence",
        name: "T. E. Lawrence",
        steps: [
          { phase: "Start (1913–14)", text: "Eccentric Oxford archaeologist happiest digging at Carchemish." },
          { phase: "Peak (1917)", text: "Captures Aqaba; invents modern desert guerrilla warfare." },
          { phase: "Turning Point", text: "Deraa trauma, Tafas massacre & guilt over Sykes–Picot deceit." },
          { phase: "After 1919", text: "Flees fame under fake names in the RAF; writes 'Seven Pillars'; dies in 1935 motorcycle crash." }
        ]
      },
      {
        track: "prufer",
        name: "Curt Prüfer",
        steps: [
          { phase: "Start (1914)", text: "Suave German spymaster plotting anti-British Jihad in Cairo." },
          { phase: "Peak (1915)", text: "Aids Ottoman Suez Canal raid & Djemal Pasha's Syria intel." },
          { phase: "Turning Point", text: "Jihad fails; Arab Revolt & Allied arms crush Ottoman front." },
          { phase: "After 1919", text: "Continues as German diplomat; joins Nazi foreign ministry in WWII; survives war, dies 1959." }
        ]
      },
      {
        track: "aaronsohn",
        name: "Aaron Aaronsohn",
        steps: [
          { phase: "Start (1914)", text: "Celebrated Jewish agronomist running Athlit farm in Palestine." },
          { phase: "Peak (1917)", text: "Builds NILI spy ring; intel helps Allenby break Beersheba." },
          { phase: "Turning Point", text: "NILI compromised; sister Sarah tortured & dies a martyr." },
          { phase: "After 1919", text: "Lobbies for Jewish homeland at Paris; vanishes in May 1919 Channel plane crash." }
        ]
      },
      {
        track: "yale",
        name: "William Yale",
        steps: [
          { phase: "Start (1914)", text: "Standard Oil scout exploring southern Palestine." },
          { phase: "Peak (1917–18)", text: "Sole U.S. intelligence agent in Cairo; sees every imperial plot." },
          { phase: "Turning Point", text: "Washington ignores his prophetic warnings of regional chaos." },
          { phase: "After 1919", text: "Leaves diplomacy; becomes a respected Middle East history professor at Univ. of New Hampshire." }
        ]
      }
    ]
  },
  {
    section: "Summary & Character Arcs",
    navTitle: "Why It Still Matters Today",
    layout: "columns",
    kicker: "Scott Anderson's Takeaway",
    date: "1919 → Today",
    title: "The Legacy: How 1914–1919 Made the Modern Middle East",
    subtitle: "Four enduring consequences Anderson traces directly back to the events of this book.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale", "history"],
    cards: [
      {
        title: "Artificial Borders & Mandates",
        accent: "history",
        beats: [
          { icon: "1", lead: "Iraq, Syria, Lebanon, Jordan", text: "Drawn along Sykes–Picot colonial lines rather than ethnic or sectarian realities — stitching Sunni, Shia, Kurds, and Christians into fragile states." },
          { icon: "2", lead: "Distrust of the West", text: "The betrayal of Hussein & Faisal planted deep, lasting suspicion of Western promises across the Arab world." }
        ]
      },
      {
        title: "The Unresolved Palestine Conflict",
        accent: "aaronsohn",
        beats: [
          { icon: "1", lead: "Competing Claims", text: "Britain's simultaneous wartime pledges to Arabs and Zionists set the stage for a century of Israeli–Palestinian conflict." },
          { icon: "2", lead: "Oil & Superpowers", text: "William Yale's early Standard Oil scouting foreshadowed the 20th century's global obsession with Middle Eastern oil." }
        ]
      }
    ],
    intersection: "Use the top chapter dropdown to jump to any chapter's itemized event summary before or after reading, or press 'G' for the full Slide Sorter Grid."
  }
];

