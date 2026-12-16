// Interactive Web Presentation Engine for "Lawrence in Arabia"

(function () {
  const TRACK_META = {
    lawrence:  { label: "T.E. Lawrence",   color: "#c26d1f" },
    prufer:    { label: "Curt Prüfer",     color: "#334155" },
    aaronsohn: { label: "Aaron Aaronsohn", color: "#1f5c99" },
    yale:      { label: "William Yale",    color: "#246b4b" },
    history:   { label: "Historical Context", color: "#7f2331" }
  };

  let currentIndex = 0;
  let activeTrackFilter = null;

  const slideFrame = document.getElementById("slide-frame");
  const sidebar = document.getElementById("sidebar");
  const sidebarList = document.getElementById("sidebar-list");
  const sidebarFilterStatus = document.getElementById("sidebar-filter-status");
  const chapterSelect = document.getElementById("chapter-select");
  const slideCounter = document.getElementById("slide-counter");
  const progressFill = document.getElementById("progress-fill");
  const progressTrack = document.getElementById("progress-track");

  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  const slides = window.SLIDES || [];

  function renderTrackBadges(tracks = []) {
    return tracks.map(t => {
      const m = TRACK_META[t];
      if (!m) return "";
      return `<span class="track-badge ${t}"><span class="b-dot"></span>${m.label}</span>`;
    }).join("");
  }

  function renderBeats(beats = []) {
    return `
      <ul class="beat-list">
        ${beats.map((b, i) => `
          <li>
            <span class="beat-icon">${b.icon || (i + 1)}</span>
            <div>${b.lead ? `<strong>${b.lead}:</strong> ` : ""}${b.text}</div>
          </li>
        `).join("")}
      </ul>
    `;
  }

  function renderPhotoCard(photo) {
    if (!photo) return "";
    const fitClass = photo.cover ? "cover-fit" : "";
    return `
      <div class="photo-card">
        <div class="photo-wrap">
          <img src="${photo.src}" alt="${photo.alt || photo.caption}" class="${fitClass}" />
          <span class="photo-tag">${photo.tag || "Historical Photograph"}</span>
        </div>
        <div class="photo-caption">
          <strong>${photo.historical ? "Historical Photo" : "Visual"}:</strong> ${photo.caption}
        </div>
      </div>
    `;
  }

  function renderStatusRow(statuses = []) {
    if (!statuses.length) return "";
    return `
      <div class="status-row">
        ${statuses.map(s => `
          <div class="status-chip ${s.track}">
            <div class="status-chip-who">
              <span>${TRACK_META[s.track]?.label || s.track}</span>
              <span class="status-chip-loc">${s.loc}</span>
            </div>
            <div>${s.state}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderCallouts(slide) {
    let html = "";
    if (slide.intersection) {
      html += `
        <div class="callout-strip callout-intersection">
          <span class="callout-badge">⇄ Storyline Intersection</span>
          <div>${slide.intersection}</div>
        </div>
      `;
    }
    if (slide.historyNote) {
      html += `
        <div class="callout-strip callout-history">
          <span class="callout-badge">★ Historical Context (Beyond the Book)</span>
          <div>${slide.historyNote}</div>
        </div>
      `;
    }
    return html;
  }

  function renderSlideContent(slide) {
    // 1. Custom Cover Slide
    if (slide.layout === "cover") {
      slideFrame.className = "slide-frame cover-slide";
      return `
        <div class="slide-inner">
          <div class="cover-grid">
            <div>
              <div class="cover-eyebrow">Visual Book Companion • Interactive Slide Deck</div>
              <h1 class="cover-h1">Lawrence in Arabia</h1>
              <div class="cover-sub">War, Deceit, Imperial Folly and the Making of the Modern Middle East<br/>— by Scott Anderson (2013)</div>
              <div class="cover-stats">
                <div class="cover-stat">
                  <div class="cover-stat-num">4</div>
                  <div class="cover-stat-lbl">Parallel Protagonists</div>
                </div>
                <div class="cover-stat">
                  <div class="cover-stat-num">18 + 2</div>
                  <div class="cover-stat-lbl">Chapters + Intro &amp; Epilogue</div>
                </div>
                <div class="cover-stat">
                  <div class="cover-stat-num">1914–19</div>
                  <div class="cover-stat-lbl">Collapse of Ottoman Era</div>
                </div>
              </div>
              <div class="cover-tracks">
                <span class="cover-track-chip"><span style="width:9px;height:9px;border-radius:50%;background:#c26d1f;display:inline-block;"></span>T.E. Lawrence (UK)</span>
                <span class="cover-track-chip"><span style="width:9px;height:9px;border-radius:50%;background:#7189a8;display:inline-block;"></span>Curt Prüfer (Germany)</span>
                <span class="cover-track-chip"><span style="width:9px;height:9px;border-radius:50%;background:#4a90d9;display:inline-block;"></span>Aaron Aaronsohn (Zionist / NILI)</span>
                <span class="cover-track-chip"><span style="width:9px;height:9px;border-radius:50%;background:#3ea877;display:inline-block;"></span>William Yale (USA)</span>
              </div>
            </div>
            ${renderPhotoCard(slide.photo)}
          </div>
        </div>
      `;
    }

    slideFrame.className = "slide-frame";

    const headerHtml = `
      <div class="slide-header">
        <div>
          <div class="slide-kicker">
            <span>${slide.kicker}</span>
            ${slide.date ? `<span class="date-chip">${slide.date}</span>` : ""}
          </div>
          <h2 class="slide-title">${slide.title}</h2>
          ${slide.subtitle ? `<div class="slide-subtitle">${slide.subtitle}</div>` : ""}
        </div>
        <div class="track-badges">${renderTrackBadges(slide.tracks)}</div>
      </div>
    `;

    // 2. Protagonist 4-card overview
    if (slide.layout === "protagonists") {
      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            <div class="grid-4">
              ${slide.characters.map(c => `
                <div class="char-card accent-${c.track}">
                  <div class="char-media">
                    ${c.photo ? `<img src="${c.photo}" alt="${c.name}" />
                      <span class="photo-tag">${c.photoTag || "Historical Photo"}</span>` : c.svgPortrait}
                  </div>
                  <div class="char-body">
                    <div class="char-name">${c.name}</div>
                    <div class="char-role" style="color:${TRACK_META[c.track]?.color}">${c.role}</div>
                    <div class="char-kv"><b>Start:</b> ${c.start}</div>
                    <div class="char-kv"><b>Goal:</b> ${c.goal}</div>
                    <div class="char-kv"><b>Arc:</b> ${c.arc}</div>
                  </div>
                </div>
              `).join("")}
            </div>
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    // 3. Supporting cast grid
    if (slide.layout === "cast") {
      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            <div class="grid-3">
              ${slide.cards.map(c => `
                <div class="card accent-${c.accent || 'brass'}">
                  <div class="card-title">${c.title} <span class="card-tag">${c.tag}</span></div>
                  ${c.photo ? `<div class="cast-media">
                    <img src="${c.photo}" alt="${c.title}" />
                    <span class="photo-tag" style="font-size:9px;padding:2px 6px;">Historical Photo</span>
                  </div>` : ""}
                  ${renderBeats(c.beats)}
                </div>
              `).join("")}
            </div>
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    // 3b. In-Depth Itemized Chapter Event Summary
    if (slide.layout === "itemized-summary") {
      const renderEventItem = (ev, i) => `
        <div class="event-item ${ev.track || 'brass'}">
          <span class="event-num">${String(i + 1).padStart(2, "0")}</span>
          <div class="event-body">
            <span class="event-head">${ev.head}</span>
            ${ev.text}
          </div>
        </div>
      `;

      const mainBlock = slide.photo
        ? `
          <div class="event-split">
            <div class="event-stack">
              ${(slide.events || []).map(renderEventItem).join("")}
            </div>
            ${renderPhotoCard(slide.photo)}
          </div>
        `
        : `
          <div class="event-grid">
            ${(slide.events || []).map(renderEventItem).join("")}
          </div>
        `;

      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            ${mainBlock}
            ${renderStatusRow(slide.statuses)}
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    // 4. Full Map or Swimlane Visual Slide
    if (slide.layout === "map-full") {
      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            <div class="grid-2">
              ${window.Maps.renderTheaterMap(slide.mapConfig)}
              <div style="display:flex;flex-direction:column;gap:12px;">
                ${slide.cards.map(c => `
                  <div class="card accent-${c.accent || 'brass'}">
                    <div class="card-title">${c.title}</div>
                    ${renderBeats(c.beats)}
                  </div>
                `).join("")}
              </div>
            </div>
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    if (slide.layout === "swimlane") {
      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            ${window.Maps.renderSwimlaneTimeline()}
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    if (slide.layout === "sykes-picot") {
      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            <div class="grid-2">
              ${window.Maps.renderSykesPicotDiagram()}
              <div style="display:flex;flex-direction:column;gap:12px;">
                ${slide.cards.map(c => `
                  <div class="card accent-${c.accent || 'history'}">
                    <div class="card-title">${c.title}</div>
                    ${renderBeats(c.beats)}
                  </div>
                `).join("")}
              </div>
            </div>
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    // 5. Character Arcs Synthesis
    if (slide.layout === "arcs") {
      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            <div class="arc-grid">
              ${slide.arcs.map(a => `
                <div class="arc-col accent-${a.track}">
                  <div class="card-title" style="color:${TRACK_META[a.track]?.color}">${a.name}</div>
                  ${a.steps.map(st => `
                    <div class="arc-step">
                      <div class="arc-step-lbl">${st.phase}</div>
                      <div>${st.text}</div>
                    </div>
                  `).join("")}
                </div>
              `).join("")}
            </div>
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    // 6. Standard Chapter Split (Cards Left + Photo or Map Right)
    if (slide.layout === "split-photo" || slide.layout === "split-map") {
      const rightPanel = slide.layout === "split-photo"
        ? renderPhotoCard(slide.photo)
        : window.Maps.renderTheaterMap(slide.mapConfig);

      return `
        <div class="slide-inner">
          ${headerHtml}
          <div class="slide-body">
            <div class="grid-2">
              <div style="display:flex;flex-direction:column;gap:12px;min-height:0;">
                ${slide.cards.map(c => `
                  <div class="card accent-${c.accent || 'brass'}">
                    <div class="card-title">${c.title} ${c.tag ? `<span class="card-tag">${c.tag}</span>` : ""}</div>
                    ${renderBeats(c.beats)}
                  </div>
                `).join("")}
              </div>
              ${rightPanel}
            </div>
            ${renderStatusRow(slide.statuses)}
            ${renderCallouts(slide)}
          </div>
        </div>
      `;
    }

    // 7. Parallel Columns (2 or 3 cards side-by-side)
    const gridClass = slide.cards && slide.cards.length === 3 ? "grid-3" : "grid-2-equal";
    return `
      <div class="slide-inner">
        ${headerHtml}
        <div class="slide-body">
          <div class="${gridClass}">
            ${(slide.cards || []).map(c => `
              <div class="card accent-${c.accent || 'brass'}">
                <div class="card-title">${c.title} ${c.tag ? `<span class="card-tag">${c.tag}</span>` : ""}</div>
                ${renderBeats(c.beats)}
              </div>
            `).join("")}
          </div>
          ${renderStatusRow(slide.statuses)}
          ${renderCallouts(slide)}
        </div>
      </div>
    `;
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentIndex = index;
    const slide = slides[currentIndex];
    slideFrame.innerHTML = renderSlideContent(slide);

    slideCounter.textContent = `${currentIndex + 1} / ${slides.length}`;
    progressFill.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;

    // Update chapter select
    chapterSelect.value = String(currentIndex);

    // Update sidebar active state
    document.querySelectorAll(".nav-item").forEach((el, idx) => {
      el.classList.toggle("active", idx === currentIndex);
      if (idx === currentIndex) {
        el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });

    // Update URL hash for bookmarking a chapter
    try {
      history.replaceState(null, "", `#slide-${currentIndex + 1}`);
    } catch (_) {}
  }

  function buildNavigation() {
    let lastSection = "";
    sidebarList.innerHTML = "";
    chapterSelect.innerHTML = "";

    slides.forEach((s, idx) => {
      if (s.section && s.section !== lastSection) {
        lastSection = s.section;
        const secEl = document.createElement("div");
        secEl.className = "nav-section-label";
        secEl.textContent = s.section;
        sidebarList.appendChild(secEl);

        const optGroup = document.createElement("optgroup");
        optGroup.label = s.section;
        chapterSelect.appendChild(optGroup);
      }

      const item = document.createElement("button");
      item.className = "nav-item";
      item.dataset.idx = idx;
      const dots = (s.tracks || []).filter(t => t !== "history").map(t =>
        `<span style="background:${TRACK_META[t]?.color || '#b58335'}"></span>`
      ).join("");
      item.innerHTML = `
        <div class="nav-item-top">
          <span class="nav-num">${String(idx + 1).padStart(2, "0")}</span>
          <span class="nav-title">${s.navTitle || s.title}</span>
          <span class="nav-dots">${dots}</span>
        </div>
      `;
      item.addEventListener("click", () => goToSlide(idx));
      sidebarList.appendChild(item);

      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${String(idx + 1).padStart(2, "0")}. ${s.navTitle || s.title}`;
      const lastGroup = chapterSelect.lastElementChild;
      if (lastGroup && lastGroup.tagName === "OPTGROUP") {
        lastGroup.appendChild(opt);
      } else {
        chapterSelect.appendChild(opt);
      }
    });
  }

  function applyTrackFilter(track) {
    activeTrackFilter = activeTrackFilter === track ? null : track;
    document.querySelectorAll(".filter-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.track === activeTrackFilter);
    });
    sidebarFilterStatus.textContent = activeTrackFilter
      ? `Focus: ${TRACK_META[activeTrackFilter].label}`
      : "All Threads";

    document.querySelectorAll(".nav-item").forEach((el, idx) => {
      const s = slides[idx];
      const matches = !activeTrackFilter || (s.tracks || []).includes(activeTrackFilter);
      el.classList.toggle("dimmed", !matches);
    });
  }

  function openModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
  }

  function openGridSorter() {
    const html = `
      <div class="sorter-grid">
        ${slides.map((s, idx) => `
          <div class="sorter-card ${idx === currentIndex ? 'current' : ''}" data-jump="${idx}">
            <div class="sorter-kicker">Slide ${idx + 1} • ${s.kicker || "Overview"}</div>
            <div class="sorter-title">${s.title}</div>
            <div class="sorter-sub">${s.date || s.section || ""}</div>
          </div>
        `).join("")}
      </div>
    `;
    openModal("All Slides — Quick Jump Grid", html);
    modalBody.querySelectorAll("[data-jump]").forEach(card => {
      card.addEventListener("click", () => {
        goToSlide(Number(card.dataset.jump));
        closeModal();
      });
    });
  }

  // Event Listeners
  document.getElementById("btn-prev").addEventListener("click", () => goToSlide(currentIndex - 1));
  document.getElementById("btn-next").addEventListener("click", () => goToSlide(currentIndex + 1));
  document.getElementById("btn-sidebar").addEventListener("click", () => sidebar.classList.toggle("collapsed"));
  document.getElementById("btn-grid").addEventListener("click", openGridSorter);
  document.getElementById("btn-map").addEventListener("click", () => {
    openModal(
      "Master Theater Map (1914–1918)",
      window.Maps.renderTheaterMap({
        highlight: ["cairo", "suez", "athlit", "jerusalem", "beersheba", "aqaba", "damascus", "medina", "mecca", "carchemish", "constantinople"],
        routes: ["hejaz", "aqaba_march", "nili_sea", "damascus_push"],
        title: "All Four Storylines Across the WWI Middle East"
      })
    );
  });
  document.getElementById("btn-timeline").addEventListener("click", () => {
    openModal("Parallel Storylines & Major Intersections (1914–1919)", window.Maps.renderSwimlaneTimeline());
  });
  document.getElementById("btn-fullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeModal();
  });

  chapterSelect.addEventListener("change", e => goToSlide(Number(e.target.value)));

  progressTrack.addEventListener("click", e => {
    const rect = progressTrack.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    goToSlide(Math.min(slides.length - 1, Math.max(0, Math.floor(ratio * slides.length))));
  });

  document.querySelectorAll(".filter-pill").forEach(btn => {
    btn.addEventListener("click", () => applyTrackFilter(btn.dataset.track));
  });

  document.addEventListener("keydown", e => {
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
    if (modalBackdrop.classList.contains("open")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === "Home") {
      goToSlide(0);
    } else if (e.key === "End") {
      goToSlide(slides.length - 1);
    } else if (e.key.toLowerCase() === "g") {
      openGridSorter();
    } else if (e.key.toLowerCase() === "m") {
      document.getElementById("btn-map").click();
    } else if (e.key.toLowerCase() === "t") {
      document.getElementById("btn-timeline").click();
    } else if (e.key.toLowerCase() === "s") {
      sidebar.classList.toggle("collapsed");
    } else if (e.key.toLowerCase() === "f") {
      document.getElementById("btn-fullscreen").click();
    }
  });

  // Init
  buildNavigation();
  const hashMatch = location.hash.match(/^#slide-(\d+)$/);
  const startIdx = hashMatch ? Math.min(slides.length - 1, Math.max(0, Number(hashMatch[1]) - 1)) : 0;
  goToSlide(startIdx);
})();
