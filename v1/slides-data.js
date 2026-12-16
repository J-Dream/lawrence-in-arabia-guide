// Slide Data for Scott Anderson's "Lawrence in Arabia" (2013)
// Zero-paragraph visual companion: Overview, Maps, Parallel Storylines, Chapters 1â€“18, Epilogue, Character Arcs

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
      src: "../assets/photos/lawrence_portrait.jpg",
      historical: true,
      tag: "Historical Photo (c. 1917â€“18)",
      caption: "T. E. Lawrence in Arab robes during the Arab Revolt. Public domain archival photograph."
    }
  },
  {
    section: "Overview & Guide",
    navTitle: "How to Read This Book",
    layout: "columns",
    kicker: "Reader's Compass",
    date: "Book Structure",
    title: "Why This Book Feels Complex â€” And How to Follow It",
    subtitle: "Scott Anderson weaves 4 parallel wartime lives instead of telling a single biography.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    cards: [
      {
        title: "The Core Premise",
        accent: "brass",
        beats: [
          { icon: "1", lead: "One Crumbling Empire", text: "The Ottoman Empire (Turkey) rules the Middle East in 1914 â€” and joins Germany in WWI." },
          { icon: "2", lead: "Four Outsiders", text: "A British archaeologist, German spy, Zionist scientist, and American oilman all operate in the same theater." },
          { icon: "3", lead: "Secret Betrayals", text: "While men fight in the desert, Britain & France secretly draw modern Middle East borders behind closed doors." }
        ]
      },
      {
        title: "How to Use This Deck",
        accent: "lawrence",
        beats: [
          { icon: "â˜…", lead: "Color-Coded Threads", text: "Orange = Lawrence â€¢ Slate = PrÃ¼fer â€¢ Blue = Aaronsohn â€¢ Green = Yale." },
          { icon: "â‡„", lead: "Intersection Strips", text: "Gold banners at the bottom of slides show when separate storylines collide." },
          { icon: "ðŸ—º", lead: "Top Bar Tools", text: "Filter any protagonist, open the Master Map (M), or view the 4-Lane Timeline (T) anytime." }
        ]
      }
    ],
    intersection: "Before reading a chapter, skim its 1â€“2 slides here to see WHO is active and WHERE they are. Review again after reading to lock in how the threads connected."
  },
  {
    section: "Overview & Guide",
    navTitle: "Meet the 4 Protagonists",
    layout: "protagonists",
    kicker: "The Four Parallel Threads",
    date: "1914â€“1919",
    title: "Meet Scott Anderson's Four Protagonists",
    subtitle: "Every chapter jumps between these four outsiders â€” each chasing a different empire's dream.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    characters: [
      {
        track: "lawrence",
        name: "T. E. Lawrence",
        role: "Britain â€¢ Arab Revolt",
        photo: "../assets/photos/lawrence_portrait.jpg",
        photoTag: "Historical Photo (1917)",
        start: "Eccentric Oxford archaeologist at Carchemish.",
        goal: "Defeat Ottomans & win Arab independence.",
        arc: "Map clerk â†’ Desert guerrilla legend â†’ Haunted by Britain's betrayal."
      },
      {
        track: "prufer",
        name: "Curt PrÃ¼fer",
        role: "Germany â€¢ Spymaster",
        svgPortrait: SVG_PRUFER,
        start: "Brilliant German Arabist & diplomat in Cairo.",
        goal: "Spark pan-Islamic Jihad to cut the Suez Canal.",
        arc: "Master manipulator â†’ Sidelined by Berlin â†’ Watches Ottoman defeat."
      },
      {
        track: "aaronsohn",
        name: "Aaron Aaronsohn",
        role: "Zionist â€¢ NILI Spy Ring",
        photo: "../assets/photos/aaronsohn_portrait.jpg",
        photoTag: "Historical Photo (c. 1915)",
        start: "World-famous Jewish agronomist in Ottoman Palestine.",
        goal: "Help Britain win so Jews gain a homeland.",
        arc: "Locust fighter â†’ Builds NILI spy ring â†’ Loses sister Sarah, dies in 1919."
      },
      {
        track: "yale",
        name: "William Yale",
        role: "USA â€¢ Standard Oil & Intel",
        svgPortrait: SVG_YALE,
        start: "Young American aristocrat scouting Palestine for oil.",
        goal: "Report ground truth to Washington.",
        arc: "Oil scout â†’ Sole U.S. agent in Cairo â†’ Unheeded prophet of chaos."
      }
    ],
    historyNote: "Note on portraits: Archival photos exist for Lawrence & Aaronsohn; Curt PrÃ¼fer & William Yale worked in deep shadow and are shown with styled dossier emblems."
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
        photo: "../assets/photos/faisal_portrait.jpg",
        beats: [
          { icon: "â€¢", lead: "Hussein", text: "Sharif of Mecca; launches the 1916 Arab Revolt expecting a pan-Arab kingdom." },
          { icon: "â€¢", lead: "Faisal", text: "Hussein's charismatic son; becomes Lawrence's military & political partner." }
        ]
      },
      {
        title: "Djemal Pasha",
        tag: "Ottoman Tyrant",
        accent: "prufer",
        photo: "../assets/photos/djemal_pasha.jpg",
        beats: [
          { icon: "â€¢", lead: "Ruler of Syria", text: "One of the Ottoman 'Three Pashas'; ruthless military governor of Syria & Palestine." },
          { icon: "â€¢", lead: "Impact", text: "Hangs Arab nationalists & terrorizes Jews â€” driving both Arabs & NILI toward Britain." }
        ]
      },
      {
        title: "Sykes, Picot & Allenby",
        tag: "Imperial Architects",
        accent: "history",
        photo: "../assets/photos/mark_sykes.jpg",
        beats: [
          { icon: "â€¢", lead: "Sykes & Picot", text: "British & French diplomats who secretly carve up the Middle East in 1916." },
          { icon: "â€¢", lead: "Gen. Allenby", text: "British commander (1917â€“18) who uses both Lawrence & NILI intel to take Jerusalem & Damascus." }
        ]
      }
    ]
  },
  {
    section: "Overview & Guide",
    navTitle: "Master Theater Map (1914â€“18)",
    layout: "map-full",
    kicker: "Geography Made Simple",
    date: "1914â€“1918",
    title: "Where Everything Happens: The WWI Middle East",
    subtitle: "Think of the map as 3 vertical zones: British Egypt (West), Ottoman Levant & Syria (Center), Desert Arabia (East).",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    mapConfig: {
      highlight: ["cairo", "suez", "athlit", "jerusalem", "aqaba", "damascus", "medina", "mecca", "carchemish"],
      routes: ["hejaz", "aqaba_march", "nili_sea", "damascus_push"],
      title: "WWI Middle East â€” All Key Flashpoints"
    },
    cards: [
      {
        title: "The 3 Strategic Chokepoints",
        accent: "brass",
        beats: [
          { icon: "1", lead: "Suez Canal (Egypt)", text: "Britain's lifeline to India; Germany & Ottomans try to cut it." },
          { icon: "2", lead: "Hejaz Railway", text: "Single Ottoman rail line from Damascus to Medina â€” Lawrence's #1 guerrilla target." },
          { icon: "3", lead: "Damascus (Syria)", text: "The ultimate political prize in the 1918 race between Arab, British, and French ambitions." }
        ]
      },
      {
        title: "Where Each Protagonist Operates",
        accent: "aaronsohn",
        beats: [
          { icon: "L", lead: "Lawrence", text: "Carchemish â†’ Cairo â†’ Arabia (Jeddah, Yanbu, Wejh, Aqaba) â†’ Damascus." },
          { icon: "P", lead: "PrÃ¼fer", text: "Cairo â†’ Constantinople â†’ Sinai/Syria with Djemal Pasha." },
          { icon: "A", lead: "Aaronsohn", text: "Athlit (Palestine coast) â†’ London â†’ Cairo." },
          { icon: "Y", lead: "Yale", text: "Jerusalem (Standard Oil) â†’ Cairo (U.S. State Dept.)." }
        ]
      }
    ]
  },
  {
    section: "Overview & Guide",
    navTitle: "Parallel Storylines & Intersections",
    layout: "swimlane",
    kicker: "Master Timeline",
    date: "1914â€“1919",
    title: "How the Four Parallel Storylines Intersect",
    subtitle: "Gold vertical lines show the 4 major moments when separate threads collide and reshape history.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    intersection: "Notice the pattern: In 1914â€“15 they work separately; in 1916â€“17 their intel & battles collide in Cairo and Palestine; in 1919 all surviving threads converge at the Paris Peace Conference."
  },

  // ==================== PART I: INTRODUCTION & CHAPTERS 1â€“5 ====================
  {
    section: "Part I: Pre-War & Outbreak (Ch 1â€“5)",
    navTitle: "Intro & Ch 1: Playboys in the Holy Land (1/2)",
    layout: "split-photo",
    kicker: "Introduction & Chapter 1 â€¢ Slide 1 of 2",
    date: "1913â€“1914",
    title: "Playboys in the Holy Land: A Powder Keg",
    subtitle: "Before the guns fire, eccentric Westerners roam a decaying Ottoman Empire.",
    tracks: ["prufer", "aaronsohn", "yale"],
    cards: [
      {
        title: "The Pre-War Stage",
        accent: "brass",
        beats: [
          { icon: "1", lead: "Ottoman Decline", text: "The 600-year-old Ottoman Empire is dubbed the 'Sick Man of Europe' â€” European powers circle like vultures." },
          { icon: "2", lead: "Cairo's Spy Hub", text: "Shepheard's Hotel in Cairo buzzes with diplomats, archaeologists, and undercover agents." },
          { icon: "3", lead: "Oil & Railroads", text: "Germany builds the Berlin-to-Baghdad railway; Britain switches its Navy from coal to oil." }
        ]
      },
      {
        title: "Why 'Playboys'?",
        accent: "yale",
        beats: [
          { icon: "â€¢", lead: "William Yale Arrives", text: "A broke New York aristocrat goes to Ottoman Palestine as a Standard Oil scout â€” posing as a wealthy traveler." },
          { icon: "â€¢", lead: "The Secret", text: "Yale secretly secures oil concessions near the Dead Sea while Europeans obsess over holy sites." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/cairo_1914.jpg",
      historical: true,
      tag: "Historical Photo (Early 1900s)",
      caption: "Shepheard's Hotel in Cairo â€” the glamorous crossroads of British officials, German spies like Curt PrÃ¼fer, and wartime intrigue."
    }
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1â€“5)",
    navTitle: "Ch 1: Playboys in the Holy Land (2/2)",
    layout: "columns",
    kicker: "Chapter 1 â€¢ Slide 2 of 2",
    date: "Early 1914",
    title: "Introducing PrÃ¼fer, Aaronsohn & Yale",
    subtitle: "Three very different men establish their pre-war footholds in Cairo and Palestine.",
    tracks: ["prufer", "aaronsohn", "yale"],
    cards: [
      {
        title: "Curt PrÃ¼fer (Cairo)",
        tag: "Germany",
        accent: "prufer",
        beats: [
          { icon: "â€¢", lead: "Double Life", text: "Officially a scholarly German diplomat; secretly builds an anti-British Egyptian spy network." },
          { icon: "â€¢", lead: "Personal Ambition", text: "Charming, ruthless, and desperate to climb German high society." }
        ]
      },
      {
        title: "Aaron Aaronsohn (Athlit)",
        tag: "Palestine",
        accent: "aaronsohn",
        beats: [
          { icon: "â€¢", lead: "Global Fame", text: "Discovered 'wild wheat' in Galilee; hailed as a scientific genius in Europe & America." },
          { icon: "â€¢", lead: "Hidden Vision", text: "Runs an experimental farm at Athlit â€” quietly dreaming of a sovereign Jewish homeland." }
        ]
      },
      {
        title: "William Yale (Jerusalem)",
        tag: "USA",
        accent: "yale",
        beats: [
          { icon: "â€¢", lead: "Standard Oil Mission", text: "Negotiates drilling rights in southern Palestine right as WWI approaches." },
          { icon: "â€¢", lead: "Front-Row Seat", text: "Builds a road to Kurnub for drilling â€” accidentally building a military route later used in war." }
        ]
      }
    ],
    intersection: "None of the four protagonists have met yet â€” but Yale and Aaronsohn are already working miles apart in Ottoman Palestine, while PrÃ¼fer watches from Cairo."
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1â€“5)",
    navTitle: "Ch 2: A Very Unusual Type",
    layout: "split-photo",
    kicker: "Chapter 2",
    date: "1888â€“1910",
    title: "A Very Unusual Type: Forging T. E. Lawrence",
    subtitle: "Anderson pauses the geopolitics to explain the strange psychology of young Ned Lawrence.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "The Family Secret",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Illegitimate Birth", text: "Lawrence's father was an Anglo-Irish baronet who ran off with the family governess; the boys grew up under a fake surname." },
          { icon: "2", lead: "Emotional Armor", text: "Strict, guilt-ridden mother breeds deep shame, asceticism, and an obsession with self-control." },
          { icon: "3", lead: "Endurance Tests", text: "As a teen, he cycles thousands of miles across France & Syria to test his body against pain." }
        ]
      },
      {
        title: "The Oxford Misfit",
        accent: "brass",
        beats: [
          { icon: "â€¢", lead: "Crusader Castles", text: "Walks 1,100 miles alone across Ottoman Syria in 1909 researching his Oxford thesis." },
          { icon: "â€¢", lead: "Key Mentor", text: "D. G. Hogarth (Oxford archaeologist & future British spymaster) spots Lawrence's rare gifts." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/lawrence_young.jpg",
      historical: true,
      tag: "Historical Photo (c. 1913)",
      caption: "Young T. E. Lawrence (right) with fellow archaeologist Leonard Woolley at the Carchemish dig in northern Syria, c. 1913."
    },
    historyNote: "Lawrence's illegitimacy wasn't widely known during his lifetime; Scott Anderson argues it explains his lifelong attraction to outsiders and his need to reinvent himself."
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1â€“5)",
    navTitle: "Ch 3: Another and Another Nice Thing",
    layout: "split-map",
    kicker: "Chapter 3",
    date: "1911â€“1914",
    title: "Carchemish: Archaeology Meets Espionage",
    subtitle: "The happiest years of Lawrence's life â€” digging ancient Hittite ruins while spying on Germans.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "Life on the Euphrates",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Cultural Immersion", text: "Unlike haughty British officials, Lawrence learns Arabic, wears local dress, and earns fierce loyalty from Arab workers." },
          { icon: "2", lead: "Dahoum", text: "Forms a deep, lifelong bond with a young Syrian water-boy named Salim Ahmed ('Dahoum')." },
          { icon: "3", lead: "German Neighbors", text: "Right beside the dig, German engineers build the strategic Baghdad Railway bridge â€” friction erupts." }
        ]
      },
      {
        title: "First Taste of Spycraft",
        accent: "brass",
        beats: [
          { icon: "â€¢", lead: "Sinai Cover Mission (1914)", text: "British intelligence hires Lawrence & Woolley to map the Sinai Desert under an 'archaeological survey' cover." },
          { icon: "â€¢", lead: "Strategic Value", text: "Their maps give Britain vital intelligence on Ottoman border routes months before war breaks out." }
        ]
      }
    ],
    mapConfig: {
      highlight: ["carchemish", "aleppo", "suez", "cairo"],
      routes: [],
      title: "Lawrence's Pre-War Path: Carchemish & Sinai"
    },
    intersection: "The Sinai survey puts Lawrence on British Intelligence's radar â€” setting him on a direct collision course with Curt PrÃ¼fer's German spies in Cairo."
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1â€“5)",
    navTitle: "Ch 4: To the Last Million (1/2)",
    layout: "split-photo",
    kicker: "Chapter 4 â€¢ Slide 1 of 2",
    date: "Aug 1914 â€“ Feb 1915",
    title: "World War I Erupts & PrÃ¼fer's Jihad Plot",
    subtitle: "Europe plunges into industrial slaughter; Germany tries to set the Islamic world ablaze.",
    tracks: ["prufer", "lawrence"],
    cards: [
      {
        title: "The Ottomans Enter the War",
        accent: "history",
        beats: [
          { icon: "1", lead: "Nov 1914", text: "The Ottoman Empire sides with Germany & Austria-Hungary against Britain, France, and Russia." },
          { icon: "2", lead: "Holy War Declared", text: "Germany persuades the Ottoman Sultan to declare 'Jihad' â€” hoping Muslims in British India & Egypt will revolt." }
        ]
      },
      {
        title: "Curt PrÃ¼fer's Big Move",
        accent: "prufer",
        beats: [
          { icon: "1", lead: "Expelled from Cairo", text: "British counter-intel forces PrÃ¼fer out of Egypt; he relocates to Ottoman Syria & Palestine." },
          { icon: "2", lead: "The Suez Raid (Feb 1915)", text: "PrÃ¼fer helps Djemal Pasha & German officers march an Ottoman army across Sinai to attack the Suez Canal." },
          { icon: "3", lead: "Result", text: "British defenders crush the crossing â€” Jihad fails to spark an Egyptian uprising." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/suez_canal_ww1.jpg",
      historical: true,
      tag: "Historical Photo (1915)",
      caption: "Allied (Australian) troops near the Suez Canal in 1915, defending Britain's imperial lifeline against the Ottoman-German offensive."
    }
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1â€“5)",
    navTitle: "Ch 4: To the Last Million (2/2)",
    layout: "columns",
    kicker: "Chapter 4 â€¢ Slide 2 of 2",
    date: "Late 1914 â€“ Early 1915",
    title: "Meanwhile in Cairo: Lawrence Enters the Map Room",
    subtitle: "A 26-year-old misfit lieutenant lands in British military intelligence.",
    tracks: ["lawrence", "prufer"],
    cards: [
      {
        title: "Lawrence Joins Cairo Intel",
        accent: "lawrence",
        beats: [
          { icon: "â€¢", lead: "Desk Officer", text: "Too small for infantry; posted to Cairo's Intelligence Department under Gilbert Clayton because of his Sinai maps." },
          { icon: "â€¢", lead: "Rule Breaker", text: "Ignores military salutes, corrects generals, and knows Syria better than any senior officer." },
          { icon: "â€¢", lead: "Secret Wish", text: "Already dreams of smashing Ottoman rule and sparking an Arab uprising." }
        ]
      },
      {
        title: "Lord Kitchener's Miscalculation",
        accent: "history",
        beats: [
          { icon: "â€¢", lead: "'To the Last Million'", text: "British War Minister Kitchener realizes WWI won't end by Christmas â€” it will drain millions of men." },
          { icon: "â€¢", lead: "Eastern Gamble", text: "To break the Western Front stalemate, London looks east toward the Ottoman Empire." }
        ]
      }
    ],
    statuses: [
      { track: "lawrence", loc: "Cairo", state: "Junior intelligence mapmaker; restless & bold." },
      { track: "prufer", loc: "Syria / Sinai", state: "Suez raid fails; pivots to espionage under Djemal Pasha." },
      { track: "aaronsohn", loc: "Athlit", state: "Trapped under Ottoman wartime rule in Palestine." },
      { track: "yale", loc: "Jerusalem", state: "Stuck watching Ottoman mobilization; oil work stalls." }
    ]
  },
  {
    section: "Part I: Pre-War & Outbreak (Ch 1â€“5)",
    navTitle: "Ch 5: A Despicable Mess",
    layout: "split-photo",
    kicker: "Chapter 5",
    date: "1915",
    title: "Gallipoli Disaster, Locusts & Djemal's Terror",
    subtitle: "Allied blunders mount while Ottoman brutality radicalizes both Arabs and Zionists.",
    tracks: ["aaronsohn", "prufer", "lawrence", "yale"],
    cards: [
      {
        title: "Britain's 'Despicable Mess'",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Gallipoli Catastrophe", text: "Britain's 1915 invasion of Turkey fails bloodily â€” shattering Allied prestige in the Middle East." },
          { icon: "2", lead: "Personal Loss", text: "Two of Lawrence's younger brothers are killed on the Western Front, deepening his fatalism." }
        ]
      },
      {
        title: "Aaronsohn's Turning Point (Palestine)",
        accent: "aaronsohn",
        beats: [
          { icon: "1", lead: "The 1915 Locust Plague", text: "Swarms devour Palestine; Djemal Pasha appoints Aaronsohn to lead the anti-locust campaign â€” giving him free travel passes!" },
          { icon: "2", lead: "Armenian Genocide Witnessed", text: "Aaronsohn & his sister Sarah witness Ottoman massacres of Armenians â€” fearing Jews are next." },
          { icon: "3", lead: "Birth of NILI", text: "Aaronsohn & Avshalom Feinberg decide: the Ottomans must be destroyed. They form a pro-British spy ring." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/djemal_pasha.jpg",
      historical: true,
      tag: "Historical Photo (c. 1915)",
      caption: "Djemal Pasha, Ottoman governor of Syria â€” his public hangings of Arab nationalists and persecution of minorities fueled both the Arab Revolt and NILI."
    },
    intersection: "Djemal Pasha's wartime terror (aided by PrÃ¼fer's intelligence network) backfires: it convinces Aaronsohn to spy for Britain AND pushes Syrian Arabs toward revolt."
  },

  // ==================== PART II: SECRETS, BETRAYAL & REVOLT (CH 6â€“10) ====================
  {
    section: "Part II: Betrayal & Revolt (Ch 6â€“10)",
    navTitle: "Ch 6: The Keepers of Secrets",
    layout: "columns",
    kicker: "Chapter 6",
    date: "Late 1915 â€“ Spring 1916",
    title: "The Arab Bureau & The Kut Debacle",
    subtitle: "Britain's Cairo spies clash with London & India over the future of Arabia.",
    tracks: ["lawrence", "aaronsohn", "prufer"],
    cards: [
      {
        title: "Cairo's 'Arab Bureau'",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Turf War", text: "British Cairo wants an independent Arab revolt; British India wants direct colonial rule in Iraq." },
          { icon: "2", lead: "Lawrence's Secret Mission", text: "Sent to Mesopotamia (Iraq) in April 1916 to bribe Ottoman generals to release 13,000 besieged British troops at Kut." },
          { icon: "3", lead: "Humiliation", text: "The bribe fails; Kut surrenders â€” Britain's worst humiliation since Yorktown. Lawrence despises British brass." }
        ]
      },
      {
        title: "Spy vs. Spy in the Levant",
        accent: "aaronsohn",
        beats: [
          { icon: "â€¢", lead: "NILI Reaches Out", text: "Avshalom Feinberg slips into Egypt to offer Aaronsohn's intelligence â€” British officers initially distrust him!" },
          { icon: "â€¢", lead: "PrÃ¼fer's Counter-Moves", text: "PrÃ¼fer runs Ottoman propaganda & spies, trying to keep Arab tribes loyal to Constantinople." }
        ]
      }
    ],
    intersection: "Lawrence's failure at Kut convinces Cairo that Britain desperately needs a new weapon in the East: an Arab Revolt from Mecca."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6â€“10)",
    navTitle: "Ch 7: Treachery (1/2) â€” Triple Promises",
    layout: "sykes-picot",
    kicker: "Chapter 7 â€¢ Slide 1 of 2",
    date: "1915â€“1916",
    title: "Treachery: The Secret Sykesâ€“Picot Agreement",
    subtitle: "The single most infamous diplomatic double-cross in modern Middle Eastern history.",
    tracks: ["lawrence", "history"],
    cards: [
      {
        title: "Promise #1: To the Arabs (1915)",
        accent: "lawrence",
        beats: [
          { icon: "â€¢", lead: "McMahonâ€“Hussein Letters", text: "Britain promises Sharif Hussein of Mecca an independent Arab kingdom if he revolts against the Ottomans." },
          { icon: "â€¢", lead: "Vague Fine Print", text: "British wording deliberately leaves Syria & Palestine ambiguous." }
        ]
      },
      {
        title: "Promise #2: To France (May 1916)",
        accent: "history",
        beats: [
          { icon: "â€¢", lead: "Sykesâ€“Picot Pact", text: "Sir Mark Sykes (UK) & FranÃ§ois Georges-Picot (France) secretly carve Ottoman Arab lands into colonial spheres." },
          { icon: "â€¢", lead: "The Betrayal", text: "France gets Syria & Lebanon; Britain gets Iraq & Jordan; Palestine becomes internationalized â€” contradicting Hussein's deal!" }
        ]
      }
    ],
    historyNote: "Sykes & Picot literally drew straight lines across deserts with colored grease pencils â€” ignoring tribal, religious, and ethnic boundaries that still fuel conflict today."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6â€“10)",
    navTitle: "Ch 7: Treachery (2/2) â€” The Original Map",
    layout: "split-photo",
    kicker: "Chapter 7 â€¢ Slide 2 of 2",
    date: "May 1916",
    title: "Why Sykesâ€“Picot Haunts Every Remaining Chapter",
    subtitle: "Lawrence learns of the secret pact â€” and faces a brutal moral crisis.",
    tracks: ["lawrence", "yale", "history"],
    cards: [
      {
        title: "Lawrence's Dilemma",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "He Knows the Secret", text: "Because Lawrence works in Cairo intelligence, he discovers Sykesâ€“Picot exists while Arabs are still dying for freedom." },
          { icon: "2", lead: "His Gamble", text: "Lawrence bets that if Arabs conquer Damascus themselves, Britain & France won't dare enforce Sykesâ€“Picot." }
        ]
      },
      {
        title: "Djemal's Brutal Crackdown",
        accent: "prufer",
        beats: [
          { icon: "â€¢", lead: "May 1916 Hangings", text: "Djemal Pasha executes 21 prominent Arab leaders in Damascus & Beirut â€” cementing Arab hatred of Ottoman rule." },
          { icon: "â€¢", lead: "Yale Watches", text: "William Yale witnesses famine and terror in Palestine, realizing the Ottoman Empire is rotting from within." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/sykes_picot_map.jpg",
      historical: true,
      contain: true,
      tag: "Historical Document (1916)",
      caption: "Original 1916 Sykesâ€“Picot Agreement map signed by Mark Sykes and FranÃ§ois Georges-Picot, dividing Ottoman lands into Blue (French) and Red (British) zones."
    }
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6â€“10)",
    navTitle: "Ch 8: The Battle Joined",
    layout: "split-photo",
    kicker: "Chapter 8",
    date: "June â€“ Oct 1916",
    title: "The Arab Revolt Erupts â€” Lawrence Sails South",
    subtitle: "Sharif Hussein fires the first shot in Mecca, but the rebellion quickly stalls.",
    tracks: ["lawrence", "aaronsohn"],
    cards: [
      {
        title: "June 1916: Revolt Begins",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Mecca Falls", text: "Sharif Hussein's Bedouin fighters capture Mecca & Jeddah, but fail to take Ottoman-held Medina." },
          { icon: "2", lead: "Stalemate", text: "Tribal fighters can't match Ottoman artillery & airplanes; British generals dismiss the revolt as a sideshow." }
        ]
      },
      {
        title: "October 1916: Jeddah Voyage",
        accent: "brass",
        beats: [
          { icon: "1", lead: "Tagging Along", text: "Lawrence wangles leave from Cairo to accompany diplomat Ronald Storrs down the Red Sea to Jeddah." },
          { icon: "2", lead: "Sizing Up the Sons", text: "Meets Hussein's son Abdullah (clever politician, not a warrior) â€” then gets permission to ride inland to meet Faisal." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/hussein_mecca.jpg",
      historical: true,
      tag: "Historical Photo (c. 1916)",
      caption: "Sharif Hussein bin Ali of Mecca, leader of the Hashemite dynasty who launched the Arab Revolt in June 1916."
    },
    intersection: "As Lawrence sails to Arabia (Oct 1916), Aaron Aaronsohn escapes Ottoman Palestine via Berlin and Denmark â€” and arrives in London to pitch Britain directly!"
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6â€“10)",
    navTitle: "Ch 9: The Man Who Would Be Kingmaker",
    layout: "split-photo",
    kicker: "Chapter 9",
    date: "Oct â€“ Nov 1916",
    title: "Meeting Faisal â€” & Aaronsohn's London Breakthrough",
    subtitle: "Two parallel breakthroughs reshape British strategy in Arabia and Palestine.",
    tracks: ["lawrence", "aaronsohn"],
    cards: [
      {
        title: "Lawrence Meets Emir Faisal",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Wadi Safra Camp", text: "Lawrence rides into the desert and finds Faisal commanding exhausted, demoralized Bedouin fighters." },
          { icon: "2", lead: "Instant Chemistry", text: "Lawrence sees the prophet-warrior he's been searching for: dignified, charismatic, and hungry for leadership." },
          { icon: "3", lead: "The Kingmaker Role", text: "Lawrence returns to Cairo and convinces British command to back Faisal â€” with Lawrence as his liaison." }
        ]
      },
      {
        title: "Parallel: Aaronsohn in London",
        accent: "aaronsohn",
        beats: [
          { icon: "1", lead: "Detained, Then Celebrated", text: "British counter-intel initially arrests Aaronsohn as a suspected German spy â€” until his deep Ottoman data amazes them." },
          { icon: "2", lead: "High-Level Access", text: "Wins over Mark Sykes & British War Office; sent to Cairo to formally activate the NILI spy network." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/faisal_portrait.jpg",
      historical: true,
      tag: "Historical Photo (c. 1918â€“19)",
      caption: "Emir Faisal ibn Hussein â€” Lawrence immediately recognized him as the charismatic leader who could unite fractious Arab tribes."
    },
    intersection: "Both Lawrence and Aaronsohn win British sponsorship in the exact same month (Nov 1916) â€” setting up two competing liberation movements backed by the same empire."
  },
  {
    section: "Part II: Betrayal & Revolt (Ch 6â€“10)",
    navTitle: "Ch 10: Neatly in the Void",
    layout: "split-map",
    kicker: "Chapter 10",
    date: "Dec 1916 â€“ Jan 1917",
    title: "Inventing Modern Guerrilla Warfare",
    subtitle: "At the brink of collapse in Yanbu, Lawrence flips military doctrine upside down.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "Crisis at Yanbu",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Ottoman Counterattack", text: "Turkish troops push Faisal back to the coastal town of Yanbu; only Royal Navy searchlights & guns save them." },
          { icon: "2", lead: "Becoming 'El Aurens'", text: "Faisal gifts Lawrence white Sherifian robes â€” helping him blend in and win Bedouin respect." }
        ]
      },
      {
        title: "The Guerrilla Epiphany",
        accent: "brass",
        beats: [
          { icon: "1", lead: "Don't Capture Medina!", text: "Lawrence realizes taking Medina would free Ottoman troops. Better to leave them trapped there, starving for supplies." },
          { icon: "2", lead: "Strike the Hejaz Railway", text: "Small, fast camel teams blow up rails & bridges â€” 'an influence, a thing invulnerable, like a gas.'" },
          { icon: "3", lead: "March North to Wejh", text: "Faisal & Lawrence bypass Medina and capture the Red Sea port of Wejh (Jan 1917), turning the tide." }
        ]
      }
    ],
    mapConfig: {
      highlight: ["jeddah", "yanbu", "medina", "wejh"],
      routes: ["hejaz", "red_sea_voyage"],
      title: "Ch 8â€“10: Bypassing Medina to Take Wejh"
    },
    historyNote: "Lawrence's 'irregular warfare' strategy â€” trading space for time and attacking logistics rather than armies â€” became a foundational text for 20th-century insurgencies."
  },

  // ==================== PART III: DESERT LEGEND, NILI & CONVERGENCE (CH 11â€“15) ====================
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11â€“15)",
    navTitle: "Ch 11: A Mist of Deceits",
    layout: "split-photo",
    kicker: "Chapter 11",
    date: "Early 1917",
    title: "NILI Goes Live â€” & The Guilt of Sykesâ€“Picot",
    subtitle: "Sarah Aaronsohn leads spies inside Palestine while Lawrence wrestles with British deceit.",
    tracks: ["aaronsohn", "lawrence", "prufer"],
    cards: [
      {
        title: "NILI's Tragic Price (Palestine)",
        accent: "aaronsohn",
        beats: [
          { icon: "1", lead: "Avshalom Feinberg Killed", text: "Crossing Sinai on foot to reach British lines, Feinberg is ambushed and killed by Bedouins near Rafah." },
          { icon: "2", lead: "Sarah Takes Command", text: "Aaron's fearless sister Sarah Aaronsohn returns to Athlit to run the spy ring inside Ottoman territory." },
          { icon: "3", lead: "Secret Sea Couriers", text: "British spy ship 'Menahem' slips up to Athlit beach at night to collect NILI's priceless Ottoman troop maps." }
        ]
      },
      {
        title: "Lawrence's Moral Rot",
        accent: "lawrence",
        beats: [
          { icon: "â€¢", lead: "Lying to Faisal", text: "Knowing Sykesâ€“Picot will rob the Arabs of Syria, Lawrence feels forced to keep encouraging Faisal to fight." },
          { icon: "â€¢", lead: "Train Raids Begin", text: "Lawrence dynamites Hejaz Railway trains â€” winning Bedouin fame while losing his innocence." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/sarah_aaronsohn.jpg",
      historical: true,
      tag: "Historical Photo (1916)",
      caption: "Avshalom Feinberg and Sarah Aaronsohn (1916) â€” the courageous core of the NILI espionage ring operating behind Ottoman lines."
    },
    intersection: "Aaronsohn is now in Cairo feeding intelligence to the exact same British intelligence headquarters (under Gilbert Clayton) that runs Lawrence!"
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11â€“15)",
    navTitle: "Ch 12: The Audacity of the Arabs",
    layout: "split-photo",
    kicker: "Chapter 12",
    date: "Spring 1917",
    title: "Recruiting Auda abu Tayi & Conceiving Aqaba",
    subtitle: "To break the stalemate â€” and outrun French ambitions â€” Lawrence plots an 'impossible' raid.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "The Strategic Dilemma",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Gaza Stalemate", text: "Britain's main army fails TWICE to break Ottoman lines at Gaza (Spring 1917)." },
          { icon: "2", lead: "French Threat", text: "French officers push to land troops in Arabia; Lawrence wants Arabs to leap north BEFORE France can claim Syria." },
          { icon: "3", lead: "The Target: Aqaba", text: "Heavily fortified Red Sea port â€” its massive naval guns point ONLY out to sea, never toward the 'impassable' desert behind it." }
        ]
      },
      {
        title: "Enter Auda abu Tayi",
        accent: "brass",
        beats: [
          { icon: "â€¢", lead: "Legendary Warrior", text: "Chieftain of the fierce Howeitat tribe; scarred by dozens of battles and motivated by loot, honor, and hatred of the Turks." },
          { icon: "â€¢", lead: "The Pact", text: "Lawrence & Faisal win Auda over at Wejh; Auda agrees to lead a small force across the lethal Nefud Desert." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/auda_abu_tayi.jpg",
      historical: true,
      tag: "Historical Photo (1917)",
      caption: "Auda abu Tayi, legendary Howeitat Bedouin chieftain photographed at Aqaba in 1917 â€” key partner in the raid."
    }
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11â€“15)",
    navTitle: "Ch 13: Aqaba (1/2) â€” The Desert March",
    layout: "split-map",
    kicker: "Chapter 13 â€¢ Slide 1 of 2",
    date: "May â€“ July 1917",
    title: "Crossing the 'Impassable' Nefud Desert",
    subtitle: "A 600-mile arc through scorching wasteland with almost no water â€” and total surprise.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "The Audacious Gamble",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Tiny Starting Force", text: "Lawrence, Auda, and ~50 riders leave Wejh (May 9, 1917) â€” without even telling British command!" },
          { icon: "2", lead: "Surviving the Nefud", text: "Brutal 120Â°F heat, sandstorms, vipers, and dying camels; Lawrence rides back alone to rescue a lost Arab fighter (Gasim)." },
          { icon: "3", lead: "Snowballing Army", text: "In Wadi Sirhan, Auda recruits hundreds of Howeitat tribesmen; Lawrence slips north on a secret solo recon near Damascus." }
        ]
      },
      {
        title: "Battle of Aba el Lissan (July 2)",
        accent: "brass",
        beats: [
          { icon: "â€¢", lead: "Decisive Clash", text: "Auda leads a ferocious camel charge smashing an Ottoman battalion guarding the pass to Aqaba (Lawrence accidentally shoots his own camel!)." },
          { icon: "â€¢", lead: "July 6, 1917", text: "The demoralized Aqaba garrison surrenders without firing its seaward cannon." }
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
    section: "Part III: Aqaba, NILI & Deceit (Ch 11â€“15)",
    navTitle: "Ch 13: Aqaba (2/2) â€” The Legend Is Born",
    layout: "split-photo",
    kicker: "Chapter 13 â€¢ Slide 2 of 2",
    date: "July 1917",
    title: "Aqaba Falls â€” & Lawrence Rides Across Sinai",
    subtitle: "Starving with 700 prisoners, Lawrence makes a 49-hour camel dash to Suez to stun Cairo.",
    tracks: ["lawrence", "yale"],
    cards: [
      {
        title: "Why Aqaba Changed the War",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Instant Strategic Value", text: "Gives Britain a direct Red Sea supply port right on the flank of the Ottoman Palestine front." },
          { icon: "2", lead: "49-Hour Dash", text: "Lawrence races 150 miles across Sinai to Suez, walks into Cairo HQ barefoot in Arab robes, and announces: 'Aqaba is ours.'" },
          { icon: "3", lead: "Blank Check", text: "New British commander General Edmund Allenby is stunned â€” he gives Lawrence gold, arms, and full backing." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/arab_revolt_aqaba.jpg",
      historical: true,
      tag: "Historical Photo (1917)",
      caption: "T. E. Lawrence riding a camel in the Arabian desert during the 1917 campaign â€” the capture of Aqaba made him a wartime legend."
    },
    intersection: "Aqaba links Lawrence's desert revolt directly to General Allenby's Palestine army â€” which is simultaneously being fed Ottoman troop locations by Aaron Aaronsohn's NILI spies!"
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11â€“15)",
    navTitle: "Ch 14: Hubris",
    layout: "columns",
    kicker: "Chapter 14",
    date: "Summer â€“ Autumn 1917",
    title: "Cairo Convergence: Allenby, Yale & NILI's Triumph",
    subtitle: "All four threads collide in 1917 as Britain prepares to smash Ottoman Palestine.",
    tracks: ["yale", "aaronsohn", "lawrence", "prufer"],
    cards: [
      {
        title: "William Yale Enters the Spy Game",
        tag: "USA",
        accent: "yale",
        beats: [
          { icon: "1", lead: "America Joins WWI", text: "In 1917, the U.S. enters the war; the State Department hires William Yale as its SOLE intelligence agent in the Middle East." },
          { icon: "2", lead: "British Stonewalling", text: "Stationed in Cairo, Yale quickly realizes Britain & France are hiding their imperial carve-up from idealistic President Wilson." }
        ]
      },
      {
        title: "NILI's Greatest Intel Coup",
        tag: "Palestine",
        accent: "aaronsohn",
        beats: [
          { icon: "1", lead: "Beersheba Blueprint", text: "Sarah Aaronsohn's NILI agents map Ottoman water wells, rail lines, and weak flanks around Beersheba." },
          { icon: "2", lead: "Allenby Breaks Through", text: "Using NILI intelligence (and a famous haversack deception), Allenby smashes the Gazaâ€“Beersheba line in Oct 1917." }
        ]
      },
      {
        title: "Lawrence's Rising Hubris",
        tag: "Arabia",
        accent: "lawrence",
        beats: [
          { icon: "â€¢", lead: "Master of the Desert", text: "Showering tribes in British gold, Lawrence blows up trains at will â€” growing both reckless and psychologically frayed." },
          { icon: "â€¢", lead: "PrÃ¼fer Sidelined", text: "German intelligence watches helplessly as their Ottoman allies begin to crack." }
        ]
      }
    ],
    intersection: "Major 1917 Convergence: Lawrence (east flank), NILI/Aaronsohn (behind enemy lines), and William Yale (Cairo observer) all operate around Allenby's Palestine offensive at once!"
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11â€“15)",
    navTitle: "Ch 15: The Gathering of People to the Flame (1/2)",
    layout: "columns",
    kicker: "Chapter 15 â€¢ Slide 1 of 2",
    date: "Oct â€“ Nov 1917",
    title: "NILI Destroyed & The Balfour Declaration",
    subtitle: "In a single devastating autumn, tragedy strikes the Aaronsohns while Britain makes Promise #3.",
    tracks: ["aaronsohn", "history", "yale"],
    cards: [
      {
        title: "The Fall of NILI & Sarah's Martyrdom",
        accent: "aaronsohn",
        beats: [
          { icon: "1", lead: "A Stray Carrier Pigeon", text: "In Sept 1917, a NILI homing pigeon lands in an Ottoman official's courtyard carrying a coded message." },
          { icon: "2", lead: "Sarah Captured (Oct 1917)", text: "Ottoman soldiers surround Zichron Yaakov; Sarah refuses to flee to protect her father and village." },
          { icon: "3", lead: "Torture & Defiance", text: "After 3 days of brutal torture without naming a single agent, Sarah shoots herself with a hidden pistol." }
        ]
      },
      {
        title: "Promise #3: The Balfour Declaration",
        accent: "history",
        beats: [
          { icon: "1", lead: "Nov 2, 1917", text: "Britain publicly pledges support for 'a national home for the Jewish people' in Palestine." },
          { icon: "2", lead: "Why Britain Did It", text: "Driven by Chaim Weizmann's lobbying, Aaronsohn's wartime value, and Britain's desire to keep France OUT of Palestine." },
          { icon: "3", lead: "Yale's Warning", text: "William Yale cables Washington warning that Arabâ€“Zionistâ€“Imperial promises will ignite generations of bloodshed." }
        ]
      }
    ],
    historyNote: "Within 24 months, Britain had promised the same territory to Arab nationalists (McMahon 1915), carved it with France (Sykesâ€“Picot 1916), and pledged it as a Jewish national home (Balfour 1917)."
  },
  {
    section: "Part III: Aqaba, NILI & Deceit (Ch 11â€“15)",
    navTitle: "Ch 15: The Gathering of People to the Flame (2/2)",
    layout: "split-photo",
    kicker: "Chapter 15 â€¢ Slide 2 of 2",
    date: "Nov 1917",
    title: "Lawrence's Breaking Point: Deraa",
    subtitle: "A failed raid and a harrowing night in Ottoman custody shatter Lawrence forever.",
    tracks: ["lawrence"],
    cards: [
      {
        title: "The Yarmuk Bridge Failure",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Too Far, Too Fast", text: "Allenby asks Lawrence to blow up the Yarmuk River railway bridges to cut off Ottoman retreat â€” the raid fails." },
          { icon: "2", lead: "Sneaking Into Deraa", text: "Desperate for intelligence, Lawrence disguises himself as a Circassian peasant and walks into the Ottoman rail town of Deraa." }
        ]
      },
      {
        title: "The Night at Deraa (Nov 20, 1917)",
        accent: "history",
        beats: [
          { icon: "1", lead: "Captured & Brutalized", text: "Ottoman soldiers arrest him as a deserter; the local governor (Hajim Bey) has him brutally whipped and sexually assaulted." },
          { icon: "2", lead: "Psychological Fracture", text: "Lawrence escapes the next morning â€” but Anderson notes the trauma permanently breaks his spirit, fueling ruthless fury in 1918." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/hejaz_railway.jpg",
      historical: true,
      tag: "Historical Photo (1916â€“18)",
      caption: "Arab Revolt operations along the Hejaz Railway â€” guerrilla demolitions pinned down thousands of Ottoman troops along the desert line."
    }
  },

  // ==================== PART IV: ENDGAME, DAMASCUS & EPILOGUE (CH 16â€“18 + EPILOGUE) ====================
  {
    section: "Part IV: Endgame & Paris (Ch 16â€“18)",
    navTitle: "Ch 16: The Gathering Fury That Ended the War",
    layout: "split-photo",
    kicker: "Chapter 16",
    date: "Dec 1917 â€“ Spring 1918",
    title: "Jerusalem Falls â€” & The Legend Goes Global",
    subtitle: "Britain takes Jerusalem, the Bolsheviks leak Sykesâ€“Picot, and an American showman films Lawrence.",
    tracks: ["lawrence", "prufer", "aaronsohn"],
    cards: [
      {
        title: "Jerusalem & The Great Leak",
        accent: "brass",
        beats: [
          { icon: "1", lead: "Dec 11, 1917", text: "General Allenby humbly enters Jerusalem on foot â€” with T. E. Lawrence marching in his honor guard." },
          { icon: "2", lead: "Sykesâ€“Picot Exposed!", text: "Russia's new Bolshevik government publishes the secret Sykesâ€“Picot treaty; Ottoman Turks gleefully wave it at Faisal." },
          { icon: "3", lead: "Battle of Tafila (Jan 1918)", text: "Lawrence wins a textbook conventional victory in winter snow, earning the DSO medal." }
        ]
      },
      {
        title: "Enter Lowell Thomas",
        accent: "lawrence",
        beats: [
          { icon: "â€¢", lead: "Hollywood-Style Myth", text: "American journalist Lowell Thomas visits Jerusalem & Aqaba â€” filming Lawrence in flowing robes to create the postwar 'Lawrence of Arabia' global craze." },
          { icon: "â€¢", lead: "PrÃ¼fer's Endgame", text: "Curt PrÃ¼fer returns to a collapsing Germany â€” his Jihad dream dead." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/allenby_jerusalem.jpg",
      historical: true,
      tag: "Historical Photo (1917)",
      caption: "General Edmund Allenby, commander of the Egyptian Expeditionary Force, whose December 1917 entry into Jerusalem marked the turning point in Palestine."
    }
  },
  {
    section: "Part IV: Endgame & Paris (Ch 16â€“18)",
    navTitle: "Ch 17: Solitary Pursuits",
    layout: "columns",
    kicker: "Chapter 17",
    date: "Spring â€“ Sept 1918",
    title: "Yale's Lonely Warnings & The Brutal Road North",
    subtitle: "Everyone is exhausted, disillusioned, and racing to grab land before the armistice.",
    tracks: ["yale", "lawrence", "aaronsohn"],
    cards: [
      {
        title: "William Yale's Isolation (Cairo)",
        tag: "USA",
        accent: "yale",
        beats: [
          { icon: "1", lead: "Voice in the Wilderness", text: "Yale sends brilliant weekly reports to Washington exposing British & French imperial games and Arab anger." },
          { icon: "2", lead: "Ignored by Washington", text: "Busy with Europe, U.S. policymakers barely read his warnings â€” leaving America blind to Middle East realities." }
        ]
      },
      {
        title: "Lawrence's Darkest Hour",
        tag: "Syria",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Battle of Megiddo (Sept 1918)", text: "Allenby launches the knockout offensive; Lawrence's Arabs sever Ottoman rail lines at Deraa." },
          { icon: "2", lead: "Tafas Massacre", text: "Finding an Arab village massacred by retreating Turks, a snapped Lawrence orders 'no prisoners' â€” slaughtering a Turkish column." }
        ]
      }
    ],
    intersection: "In Cairo, William Yale and Aaron Aaronsohn meet and debate the future of Palestine â€” Yale warns that imposing Zionism without Arab consent will trigger endless war."
  },
  {
    section: "Part IV: Endgame & Paris (Ch 16â€“18)",
    navTitle: "Ch 18: Damascus (1/2) â€” The Race",
    layout: "split-map",
    kicker: "Chapter 18 â€¢ Slide 1 of 2",
    date: "Oct 1, 1918",
    title: "The Race to Damascus",
    subtitle: "Lawrence & Faisal's army storm into the ancient capital â€” hoping possession beats paper treaties.",
    tracks: ["lawrence", "prufer"],
    cards: [
      {
        title: "Total Ottoman Collapse",
        accent: "lawrence",
        beats: [
          { icon: "1", lead: "Oct 1, 1918", text: "Australian cavalry actually skirts Damascus first, but Allenby lets Faisal's Arab army enter as liberators." },
          { icon: "2", lead: "Three Days of Chaos", text: "With Turks gone, rival Arab factions fight for control, cholera rages, and a hospital overflows with dying prisoners." },
          { icon: "3", lead: "Lawrence Runs a City", text: "For 72 sleepless hours, Lawrence acts as de facto mayor â€” restoring water, police, and Faisal's Arab government." }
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
    section: "Part IV: Endgame & Paris (Ch 16â€“18)",
    navTitle: "Ch 18: Damascus (2/2) â€” The Rug Pulled Out",
    layout: "split-photo",
    kicker: "Chapter 18 â€¢ Slide 2 of 2",
    date: "Oct 3â€“4, 1918",
    title: "Victory Turns to Ashes in 48 Hours",
    subtitle: "Allenby arrives at the Victoria Hotel and delivers the devastating truth to Faisal.",
    tracks: ["lawrence", "history"],
    cards: [
      {
        title: "The Confrontation at Victoria Hotel",
        accent: "history",
        beats: [
          { icon: "1", lead: "Allenby's Bombshell", text: "Allenby tells Faisal that under Sykesâ€“Picot, France will control coastal Syria & Lebanon â€” and Faisal must accept French 'advisors.'" },
          { icon: "2", lead: "Faisal's Fury", text: "Faisal explodes in outrage; Lawrence feels sickened by his own complicity in Britain's deceit." },
          { icon: "3", lead: "Lawrence Walks Away", text: "Exhausted and broken, Lawrence asks Allenby for leave and departs Damascus the very next day." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/damascus_1918.jpg",
      historical: true,
      tag: "Historical Photo (Oct 1918)",
      caption: "T. E. Lawrence on the balcony of the Victoria Hotel in Damascus, October 1918 â€” moments before leaving Arabia forever."
    }
  },
  {
    section: "Part IV: Endgame & Paris (Ch 16â€“18)",
    navTitle: "Epilogue: Paris (1919)",
    layout: "split-photo",
    kicker: "Epilogue: Paris",
    date: "1919",
    title: "The Paris Peace Conference: Drawing the Modern Map",
    subtitle: "The four storylines converge one final time â€” as imperial hubris seals the Middle East's fate.",
    tracks: ["lawrence", "aaronsohn", "yale", "history"],
    cards: [
      {
        title: "Final Convergence in Paris",
        accent: "brass",
        beats: [
          { icon: "1", lead: "Lawrence & Faisal", text: "Lawrence lobbies relentlessly at Versailles in Arab headdress â€” but Britain trades Syria to France to keep Iraq & Palestine." },
          { icon: "2", lead: "Aaronsohn's Last Act", text: "Advises the Zionist delegation in Paris, pushing for generous borders; dies mysteriously when his plane vanishes over the English Channel (May 1919)." },
          { icon: "3", lead: "Yale & Kingâ€“Crane", text: "William Yale joins the U.S. Kingâ€“Crane Commission; locals overwhelmingly oppose French/British mandates â€” Paris ignores the report." }
        ]
      }
    ],
    photo: {
      src: "../assets/photos/paris_peace_faisal.jpg",
      historical: true,
      tag: "Historical Photo (1919)",
      caption: "Emir Faisal's delegation at the 1919 Paris Peace Conference (Versailles) â€” T. E. Lawrence stands directly behind Faisal's left shoulder."
    },
    historyNote: "In 1920, France crushed Faisal's kingdom in Damascus by force. Britain later installed Faisal as King of Iraq and his brother Abdullah as Emir of Transjordan â€” borders still contested a century later."
  },

  // ==================== CLOSING SYNTHESIS: CHARACTER ARCS ====================
  {
    section: "Summary & Character Arcs",
    navTitle: "Complete Character Arcs (All 4)",
    layout: "arcs",
    kicker: "Full Story Arcs",
    date: "1914 â†’ 1919 â†’ Aftermath",
    title: "How All Four Protagonists Transformed",
    subtitle: "Compare every protagonist's journey from pre-war outsider to postwar legacy.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale"],
    arcs: [
      {
        track: "lawrence",
        name: "T. E. Lawrence",
        steps: [
          { phase: "Start (1913â€“14)", text: "Eccentric Oxford archaeologist happiest digging at Carchemish." },
          { phase: "Peak (1917)", text: "Captures Aqaba; invents modern desert guerrilla warfare." },
          { phase: "Turning Point", text: "Deraa trauma & guilt over Sykesâ€“Picot deceit." },
          { phase: "After 1919", text: "Flees fame under fake names in the RAF; writes 'Seven Pillars'; dies in 1935 motorcycle crash." }
        ]
      },
      {
        track: "prufer",
        name: "Curt PrÃ¼fer",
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
          { phase: "Peak (1917â€“18)", text: "Sole U.S. intelligence agent in Cairo; sees every imperial plot." },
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
    date: "1919 â†’ Today",
    title: "The Legacy: How 1914â€“1919 Made the Modern Middle East",
    subtitle: "Four enduring consequences Anderson traces directly back to the events of this book.",
    tracks: ["lawrence", "prufer", "aaronsohn", "yale", "history"],
    cards: [
      {
        title: "Artificial Borders & Mandates",
        accent: "history",
        beats: [
          { icon: "1", lead: "Iraq, Syria, Lebanon, Jordan", text: "Drawn along Sykesâ€“Picot colonial lines rather than ethnic or sectarian realities â€” stitching Sunni, Shia, Kurds, and Christians into fragile states." },
          { icon: "2", lead: "Distrust of the West", text: "The betrayal of Hussein & Faisal planted deep, lasting suspicion of Western promises across the Arab world." }
        ]
      },
      {
        title: "The Unresolved Palestine Conflict",
        accent: "aaronsohn",
        beats: [
          { icon: "1", lead: "Competing Claims", text: "Britain's simultaneous wartime pledges to Arabs and Zionists set the stage for a century of Israeliâ€“Palestinian conflict." },
          { icon: "2", lead: "Oil & Superpowers", text: "William Yale's early Standard Oil scouting foreshadowed the 20th century's global obsession with Middle Eastern oil." }
        ]
      }
    ],
    intersection: "You can jump back to ANY chapter using the top dropdown, filter any single character's journey with the top pills, or press 'G' for the full Slide Sorter Grid."
  }
];



