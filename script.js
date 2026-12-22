/* =========================================================================
   Continuous Soil Fertility Monitor — Script (script.js)
   Simple, well-commented vanilla JavaScript for:
   1. Responsive mobile navigation menu
   2. Active navigation highlighting while scrolling
   3. Interactive Working Principle block diagram
   4. Demonstration dashboard readings, Refresh Readings & Reset buttons
   5. Live SVG Moisture Gauge, NPK Bar Chart, pH Marker & 7-Day Trend Chart
   6. Demonstration Plot Tabs (Plot A, B, C) and Suggested Action advice
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* -----------------------------------------------------------------------
     1. MOBILE NAVIGATION MENU
     ----------------------------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu automatically when any link is clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Close menu on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
      }
    });
  }

  /* -----------------------------------------------------------------------
     2. ACTIVE NAVIGATION LINK ON SCROLL
     ----------------------------------------------------------------------- */
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const siteHeader = document.getElementById("siteHeader");

  function updateHeaderState() {
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", window.scrollY > 40);
    }
  }

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let activeId = sections[0] ? sections[0].id : "home";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", matches);
    });
  }

  window.addEventListener("scroll", () => {
    updateHeaderState();
    updateActiveNav();
  }, { passive: true });
  updateHeaderState();
  updateActiveNav();

  /* -----------------------------------------------------------------------
     3. INTERACTIVE WORKING PRINCIPLE BLOCK DIAGRAM
     ----------------------------------------------------------------------- */
  const workflowSteps = [
    {
      title: "Step 1: Soil Sensors",
      text: "Stainless steel sensor probes are inserted directly into the root zone of the crop. They detect physical and chemical soil conditions such as moisture, temperature, pH, and NPK nutrient availability without disturbing the surrounding plants."
    },
    {
      title: "Step 2: Microcontroller",
      text: "A low-power microcontroller (such as an Arduino Uno or ESP32) reads electrical signals from each soil sensor at regular intervals and safely powers the probes."
    },
    {
      title: "Step 3: Data Processing",
      text: "Raw voltage values are converted into standard units (%, °C, pH, and mg/kg), checked against optimal crop ranges, and cleaned to remove brief sensor noise."
    },
    {
      title: "Step 4: Monitoring Dashboard",
      text: "Processed readings are displayed on a clear web dashboard using KPI cards, gauges, a pH spectrum bar, and nutrient charts so trends are easy to understand at a glance."
    },
    {
      title: "Step 5: Farmer Action",
      text: "Based on the dashboard guidance, the farmer decides when to irrigate, adjust acidity, or apply targeted fertilizer—saving resources and improving crop yield."
    }
  ];

  const diagramNodes = Array.from(document.querySelectorAll(".diagram-node"));
  const stepCards = Array.from(document.querySelectorAll(".step-card"));
  const detailTitle = document.getElementById("diagramDetailTitle");
  const detailText = document.getElementById("diagramDetailText");

  function selectWorkflowStep(index) {
    const step = workflowSteps[index];
    if (!step) return;

    diagramNodes.forEach((node, i) => {
      const active = i === index;
      node.classList.toggle("active", active);
      node.setAttribute("aria-selected", String(active));
    });

    stepCards.forEach((card, i) => {
      card.classList.toggle("active", i === index);
    });

    if (detailTitle) detailTitle.textContent = step.title;
    if (detailText) detailText.textContent = step.text;
  }

  diagramNodes.forEach((node) => {
    node.addEventListener("click", () => {
      selectWorkflowStep(Number(node.dataset.step));
    });
  });

  stepCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectWorkflowStep(Number(card.dataset.stepCard));
    });
  });

  selectWorkflowStep(0);

  /* -----------------------------------------------------------------------
     4. MONITORING DASHBOARD DATA & PLOT PRESETS
     Exact baseline values required on initial load:
     Moisture 45%, Temp 28°C, pH 6.8, N 50, P 25, K 40 mg/kg
     ----------------------------------------------------------------------- */
  const PLOT_PRESETS = {
    A: {
      label: "Field Plot A · Demonstration Node #001",
      barLabel: "Plot A · Wheat Field",
      crop: "Wheat",
      node: "SN-DEMO-001",
      soil: "Loam Soil",
      image: "./src/assets/images/plot_wheat_field_1797900011937.jpg",
      imageAlt: "Elevated view of Plot A wheat field in loam soil",
      readings: {
        moisture: 45,
        temperature: 28,
        ph: 6.8,
        nitrogen: 50,
        phosphorus: 25,
        potassium: 40
      },
      trendMoisture: [41, 43, 46, 44, 42, 47, 45],
      trendTemp: [26, 27, 29, 28, 27, 29, 28]
    },
    B: {
      label: "Field Plot B · Demonstration Node #002",
      barLabel: "Plot B · Tomato Plot",
      crop: "Tomato",
      node: "SN-DEMO-002",
      soil: "Sandy Loam",
      image: "./src/assets/images/plot_tomato_field_1797900012152.jpg",
      imageAlt: "Elevated view of Plot B tomato plot with drip irrigation in sandy loam soil",
      readings: {
        moisture: 36,
        temperature: 30,
        ph: 6.3,
        nitrogen: 58,
        phosphorus: 31,
        potassium: 48
      },
      trendMoisture: [44, 42, 40, 39, 38, 37, 36],
      trendTemp: [27, 28, 29, 30, 29, 31, 30]
    },
    C: {
      label: "Field Plot C · Demonstration Node #003",
      barLabel: "Plot C · Rice Paddy",
      crop: "Rice",
      node: "SN-DEMO-003",
      soil: "Clay Loam",
      image: "./src/assets/images/plot_rice_paddy_1797900012532.jpg",
      imageAlt: "Elevated view of Plot C flooded green rice paddy in clay loam soil",
      readings: {
        moisture: 64,
        temperature: 25,
        ph: 5.9,
        nitrogen: 43,
        phosphorus: 22,
        potassium: 36
      },
      trendMoisture: [58, 60, 62, 65, 63, 62, 64],
      trendTemp: [24, 25, 24, 25, 26, 25, 25]
    }
  };

  // Preload plot photos so switching tabs is instantaneous
  Object.values(PLOT_PRESETS).forEach((preset) => {
    const img = new Image();
    img.src = preset.image;
  });

  let activePlotKey = "A";
  let currentReadings = { ...PLOT_PRESETS.A.readings };
  let currentTrendMoisture = [...PLOT_PRESETS.A.trendMoisture];
  let currentTrendTemp = [...PLOT_PRESETS.A.trendTemp];

  // Utility: clamp a number between min and max
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  // Utility: determine status text, CSS class, and fill color for each metric
  function evaluateMetric(value, lowGood, highGood, lowWarn, highWarn) {
    if (value >= lowGood && value <= highGood) {
      return { label: "Good", cls: "status-good", color: "#226b44" };
    }
    if (value >= lowWarn && value <= highWarn) {
      return { label: "Fair", cls: "status-fair", color: "#c27810" };
    }
    return {
      label: value < lowWarn ? "Low" : "High",
      cls: "status-alert",
      color: "#b4362c"
    };
  }

  // Update a single KPI card
  function updateKpiCard(valId, barId, statusId, displayHtml, pct, statusInfo) {
    const valEl = document.getElementById(valId);
    const barEl = document.getElementById(barId);
    const statusEl = document.getElementById(statusId);

    if (valEl) valEl.innerHTML = displayHtml;
    if (barEl) {
      barEl.style.width = `${clamp(pct, 6, 100)}%`;
      barEl.style.backgroundColor = statusInfo.color;
    }
    if (statusEl) {
      statusEl.textContent = statusInfo.label;
      statusEl.className = `kpi-status ${statusInfo.cls}`;
    }
  }

  // Update SVG Moisture Semicircle Gauge
  function renderMoistureGauge(moisture, statusInfo) {
    const arc = document.getElementById("moistureGaugeArc");
    const percentText = document.getElementById("gaugePercentText");
    const statusText = document.getElementById("gaugeStatusText");

    // Arc length for semicircle radius 86 is pi * 86 = 270.18
    const arcLength = 270.18;
    const clamped = clamp(moisture, 0, 100);
    const offset = arcLength * (1 - clamped / 100);

    if (arc) {
      arc.setAttribute("stroke-dashoffset", offset.toFixed(2));
      arc.setAttribute("stroke", statusInfo.color);
    }
    if (percentText) percentText.textContent = `${moisture}%`;
    if (statusText) {
      if (moisture < 40) statusText.textContent = "Low — irrigate soon";
      else if (moisture > 60) statusText.textContent = "High — pause watering";
      else statusText.textContent = "Optimal moisture";
    }
  }

  // Update Soil pH Spectrum Marker
  function renderPhScale(ph) {
    const marker = document.getElementById("phMarker");
    const markerLabel = document.getElementById("phMarkerLabel");
    const summary = document.getElementById("phSummaryText");

    // Map pH 4.0..9.0 onto 0..100%
    const positionPct = clamp(((ph - 4.0) / 5.0) * 100, 4, 96);

    if (marker) marker.style.left = `${positionPct.toFixed(1)}%`;
    if (markerLabel) markerLabel.textContent = ph.toFixed(1);

    if (summary) {
      if (ph < 6.0) {
        summary.textContent = `pH ${ph.toFixed(1)} · Acidic soil (consider lime treatment if needed)`;
      } else if (ph <= 7.5) {
        summary.textContent = `pH ${ph.toFixed(1)} · Neutral to slightly acidic (ideal for most crops)`;
      } else {
        summary.textContent = `pH ${ph.toFixed(1)} · Alkaline soil (monitor micronutrient uptake)`;
      }
    }
  }

  // Build crisp SVG Bar Chart for NPK levels
  function renderNpkChart(nitrogen, phosphorus, potassium) {
    const svg = document.getElementById("npkChart");
    if (!svg) return;

    const maxVal = 80;
    const chartTop = 20;
    const chartBottom = 132;
    const chartHeight = chartBottom - chartTop;

    const bars = [
      { label: "Nitrogen (N)", value: nitrogen, color: "#1d653e" },
      { label: "Phosphorus (P)", value: phosphorus, color: "#429463" },
      { label: "Potassium (K)", value: potassium, color: "#70b085" }
    ];

    // Grid lines every 20 mg/kg
    let markup = "";
    [0, 20, 40, 60, 80].forEach((tick) => {
      const y = chartBottom - (tick / maxVal) * chartHeight;
      markup += `<line x1="36" y1="${y}" x2="304" y2="${y}" stroke="#dfe9e2" stroke-width="1"></line>`;
      markup += `<text x="28" y="${y + 4}" text-anchor="end" fill="#5b7365" font-size="10" font-family="IBM Plex Mono, monospace">${tick}</text>`;
    });

    // Draw the 3 nutrient bars
    bars.forEach((bar, index) => {
      const barWidth = 50;
      const x = 62 + index * 82;
      const clampedVal = clamp(bar.value, 0, maxVal);
      const height = (clampedVal / maxVal) * chartHeight;
      const y = chartBottom - height;

      markup += `<rect x="${x}" y="${y.toFixed(1)}" width="${barWidth}" height="${height.toFixed(1)}" rx="5" fill="${bar.color}"></rect>`;
      markup += `<text x="${x + barWidth / 2}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="#15241c" font-size="11" font-weight="600" font-family="IBM Plex Mono, monospace">${bar.value}</text>`;
      markup += `<text x="${x + barWidth / 2}" y="${chartBottom + 18}" text-anchor="middle" fill="#3e5548" font-size="10.5" font-family="DM Sans, sans-serif">${bar.label}</text>`;
    });

    svg.innerHTML = markup;
  }

  // Build crisp SVG 7-Day Line Chart for Moisture (%) and Temperature (°C)
  function renderTrendChart(moistureSeries, tempSeries) {
    const svg = document.getElementById("trendChart");
    if (!svg) return;

    const days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Today"];
    const padLeft = 44;
    const padRight = 24;
    const padTop = 20;
    const padBottom = 34;
    const width = 760 - padLeft - padRight;
    const height = 190 - padTop - padBottom;
    const maxVal = 80;

    let markup = "";

    // Horizontal grid lines
    [0, 20, 40, 60, 80].forEach((tick) => {
      const y = padTop + height - (tick / maxVal) * height;
      markup += `<line x1="${padLeft}" y1="${y}" x2="${padLeft + width}" y2="${y}" stroke="#dfe9e2" stroke-width="1"></line>`;
      markup += `<text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" fill="#5b7365" font-size="11" font-family="IBM Plex Mono, monospace">${tick}</text>`;
    });

    function toPoints(series) {
      return series.map((val, i) => {
        const x = padLeft + (i / (series.length - 1)) * width;
        const y = padTop + height - (clamp(val, 0, maxVal) / maxVal) * height;
        return { x, y, val };
      });
    }

    const moisturePts = toPoints(moistureSeries);
    const tempPts = toPoints(tempSeries);

    const moisturePath = moisturePts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    const tempPath = tempPts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

    // Subtle shaded area under moisture line
    const moistureArea = `${moisturePath} L ${moisturePts[moisturePts.length - 1].x.toFixed(1)} ${padTop + height} L ${moisturePts[0].x.toFixed(1)} ${padTop + height} Z`;
    markup += `<path d="${moistureArea}" fill="rgba(34, 107, 68, 0.08)"></path>`;

    // Plot lines
    markup += `<path d="${moisturePath}" fill="none" stroke="#226b44" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path>`;
    markup += `<path d="${tempPath}" fill="none" stroke="#c26d18" stroke-width="2.5" stroke-dasharray="5 4" stroke-linejoin="round" stroke-linecap="round"></path>`;

    // Data point dots and day labels
    moisturePts.forEach((p, i) => {
      markup += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#226b44"></circle>`;
      markup += `<text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" fill="#14452f" font-size="10.5" font-family="IBM Plex Mono, monospace">${p.val}%</text>`;
      markup += `<text x="${p.x.toFixed(1)}" y="${padTop + height + 20}" text-anchor="middle" fill="#4f6659" font-size="11" font-family="DM Sans, sans-serif">${days[i]}</text>`;
    });

    tempPts.forEach((p) => {
      markup += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#c26d18"></circle>`;
      markup += `<text x="${p.x.toFixed(1)}" y="${(p.y + 15).toFixed(1)}" text-anchor="middle" fill="#9e560e" font-size="10" font-family="IBM Plex Mono, monospace">${p.val}°</text>`;
    });

    svg.innerHTML = markup;
  }

  // Generate friendly plain-language Suggested Action
  function renderAdvisory(r) {
    const advisoryEl = document.getElementById("advisoryText");
    if (!advisoryEl) return;

    const notes = [];
    if (r.moisture < 40) notes.push("Soil moisture is below target—schedule light irrigation.");
    else if (r.moisture > 60) notes.push("Soil moisture is high—delay watering to protect roots.");

    if (r.ph < 6.0) notes.push("Soil is slightly acidic—check whether lime is needed.");
    else if (r.ph > 7.5) notes.push("Soil is slightly alkaline—organic compost can help balance pH.");

    if (r.nitrogen < 40) notes.push("Nitrogen looks low—consider targeted nitrogen-rich fertilizer.");
    if (r.phosphorus < 20) notes.push("Phosphorus is low—support roots with balanced phosphate.");
    if (r.potassium < 35) notes.push("Potassium is low—potash can improve stem strength.");

    if (notes.length === 0) {
      advisoryEl.textContent = "All six demonstration parameters are within their optimal range. Maintain regular watering and monitor again after rainfall.";
    } else {
      advisoryEl.textContent = notes.slice(0, 2).join(" ");
    }
  }

  // Master render function for the entire dashboard
  function renderDashboard(timestampLabel) {
    const r = currentReadings;

    const moistureStatus = evaluateMetric(r.moisture, 40, 60, 30, 70);
    const tempStatus = evaluateMetric(r.temperature, 20, 30, 16, 34);
    const phStatus = evaluateMetric(r.ph, 6.0, 7.5, 5.5, 8.0);
    const nStatus = evaluateMetric(r.nitrogen, 40, 65, 30, 75);
    const pStatus = evaluateMetric(r.phosphorus, 20, 40, 15, 50);
    const kStatus = evaluateMetric(r.potassium, 35, 60, 25, 70);

    updateKpiCard("valMoisture", "barMoisture", "statusMoisture", `${r.moisture}%`, r.moisture, moistureStatus);
    updateKpiCard("valTemp", "barTemp", "statusTemp", `${r.temperature}°C`, (r.temperature / 45) * 100, tempStatus);
    updateKpiCard("valPh", "barPh", "statusPh", r.ph.toFixed(1), ((r.ph - 4) / 5) * 100, phStatus);
    updateKpiCard("valNitrogen", "barNitrogen", "statusNitrogen", `${r.nitrogen} <small>mg/kg</small>`, (r.nitrogen / 80) * 100, nStatus);
    updateKpiCard("valPhosphorus", "barPhosphorus", "statusPhosphorus", `${r.phosphorus} <small>mg/kg</small>`, (r.phosphorus / 55) * 100, pStatus);
    updateKpiCard("valPotassium", "barPotassium", "statusPotassium", `${r.potassium} <small>mg/kg</small>`, (r.potassium / 75) * 100, kStatus);

    renderMoistureGauge(r.moisture, moistureStatus);
    renderPhScale(r.ph);
    renderNpkChart(r.nitrogen, r.phosphorus, r.potassium);
    renderTrendChart(currentTrendMoisture, currentTrendTemp);
    renderAdvisory(r);

    const timestampEl = document.getElementById("dashTimestamp");
    if (timestampEl && timestampLabel) {
      timestampEl.textContent = timestampLabel;
    }
  }

  // Random integer helper
  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Slider controls map
  const sliderRefs = {
    moisture: { input: document.getElementById("sliderMoisture"), out: document.getElementById("sliderValMoisture"), fmt: (v) => `${v}%` },
    temperature: { input: document.getElementById("sliderTemp"), out: document.getElementById("sliderValTemp"), fmt: (v) => `${v}°C` },
    ph: { input: document.getElementById("sliderPh"), out: document.getElementById("sliderValPh"), fmt: (v) => Number(v).toFixed(1) },
    nitrogen: { input: document.getElementById("sliderNitrogen"), out: document.getElementById("sliderValNitrogen"), fmt: (v) => `${v} mg/kg` },
    phosphorus: { input: document.getElementById("sliderPhosphorus"), out: document.getElementById("sliderValPhosphorus"), fmt: (v) => `${v} mg/kg` },
    potassium: { input: document.getElementById("sliderPotassium"), out: document.getElementById("sliderValPotassium"), fmt: (v) => `${v} mg/kg` }
  };

  function syncSlidersFromReadings(r) {
    Object.keys(sliderRefs).forEach((key) => {
      const ref = sliderRefs[key];
      if (!ref.input || !ref.out) return;
      ref.input.value = String(r[key]);
      ref.out.textContent = ref.fmt(r[key]);
    });
  }

  // Scenario preset definitions for one-click demonstrations
  const SCENARIOS = {
    optimal: {
      label: "Optimal Soil scenario applied (demo values)",
      readings: { moisture: 45, temperature: 28, ph: 6.8, nitrogen: 50, phosphorus: 25, potassium: 40 }
    },
    drought: {
      label: "Dry Soil Alert scenario applied (demo values)",
      readings: { moisture: 22, temperature: 36, ph: 7.2, nitrogen: 42, phosphorus: 21, potassium: 38 }
    },
    "low-nitrogen": {
      label: "Low Nitrogen scenario applied (demo values)",
      readings: { moisture: 49, temperature: 26, ph: 6.5, nitrogen: 18, phosphorus: 24, potassium: 39 }
    },
    acidic: {
      label: "Acidic Soil pH scenario applied (demo values)",
      readings: { moisture: 55, temperature: 24, ph: 5.1, nitrogen: 46, phosphorus: 16, potassium: 34 }
    }
  };

  const presetButtons = Array.from(document.querySelectorAll(".preset-btn"));

  function setActivePreset(key) {
    presetButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.scenario === key);
    });
  }

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.scenario;
      const scenario = SCENARIOS[key];
      if (!scenario) return;

      currentReadings = { ...scenario.readings };
      currentTrendMoisture = [...currentTrendMoisture.slice(0, 6), currentReadings.moisture];
      currentTrendTemp = [...currentTrendTemp.slice(0, 6), currentReadings.temperature];
      setActivePreset(key);
      syncSlidersFromReadings(currentReadings);
      renderDashboard(`Sample dataset · ${scenario.label}`);
    });
  });

  // Live range slider handlers: update KPI cards, gauges, charts, and advice immediately
  Object.keys(sliderRefs).forEach((key) => {
    const ref = sliderRefs[key];
    if (!ref.input) return;
    ref.input.addEventListener("input", () => {
      const val = key === "ph" ? Number(parseFloat(ref.input.value).toFixed(1)) : Number(ref.input.value);
      currentReadings[key] = val;
      if (ref.out) ref.out.textContent = ref.fmt(val);

      if (key === "moisture") {
        currentTrendMoisture = [...currentTrendMoisture.slice(0, 6), val];
      } else if (key === "temperature") {
        currentTrendTemp = [...currentTrendTemp.slice(0, 6), val];
      }

      setActivePreset(null);
      renderDashboard("Sample dataset · Adjusted manually with simulator sliders");
    });
  });

  // Quick-jump rail buttons inside the dashboard
  const railButtons = Array.from(document.querySelectorAll("[data-dash-jump]"));
  railButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.dashJump;
      const target = document.getElementById(targetId);
      railButtons.forEach((b) => {
        if (b.classList.contains("rail-item")) b.classList.remove("rail-active");
      });
      if (btn.classList.contains("rail-item")) btn.classList.add("rail-active");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Update plot metadata and load that plot's baseline values
  const plotTabs = Array.from(document.querySelectorAll(".plot-tab"));

  function selectPlot(plotKey) {
    const preset = PLOT_PRESETS[plotKey];
    if (!preset) return;

    activePlotKey = plotKey;
    currentReadings = { ...preset.readings };
    currentTrendMoisture = [...preset.trendMoisture];
    currentTrendTemp = [...preset.trendTemp];

    plotTabs.forEach((tab) => {
      const active = tab.dataset.plot === plotKey;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const titleEl = document.getElementById("dashPlotTitle");
    const barEl = document.getElementById("plotLabelBar");
    const cropEl = document.getElementById("specCrop");
    const nodeEl = document.getElementById("specNode");
    const soilEl = document.getElementById("specSoil");
    const mapImgEl = document.getElementById("fieldMapImg");

    if (titleEl) titleEl.textContent = preset.label;
    if (barEl) barEl.textContent = preset.barLabel;
    if (cropEl) cropEl.textContent = preset.crop;
    if (nodeEl) nodeEl.textContent = preset.node;
    if (soilEl) soilEl.textContent = preset.soil;
    if (mapImgEl) {
      mapImgEl.src = preset.image;
      mapImgEl.alt = preset.imageAlt;
    }

    setActivePreset(plotKey === "A" ? "optimal" : null);
    syncSlidersFromReadings(currentReadings);
    renderDashboard("Sample dataset · Demonstration baseline loaded");
  }

  plotTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectPlot(tab.dataset.plot);
    });
  });

  /* -----------------------------------------------------------------------
     5. REFRESH READINGS, RESET & DOWNLOAD CSV BUTTONS
     ----------------------------------------------------------------------- */
  const refreshBtn = document.getElementById("refreshBtn");
  const resetBtn = document.getElementById("resetBtn");
  const downloadCsvBtn = document.getElementById("downloadCsvBtn");

  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      // Generate realistic demonstration sensor values
      const newReadings = {
        moisture: randomInt(26, 72),
        temperature: randomInt(19, 34),
        ph: Number((Math.random() * 2.6 + 5.4).toFixed(1)),
        nitrogen: randomInt(28, 72),
        phosphorus: randomInt(14, 46),
        potassium: randomInt(24, 66)
      };

      currentReadings = newReadings;

      // Shift the 7-day trend forward and append the new reading
      currentTrendMoisture = [...currentTrendMoisture.slice(1), newReadings.moisture];
      currentTrendTemp = [...currentTrendTemp.slice(1), newReadings.temperature];

      const timeString = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });

      setActivePreset(null);
      syncSlidersFromReadings(currentReadings);
      renderDashboard(`Sample dataset · Refreshed at ${timeString} (demo values only)`);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      selectPlot("A");
      const timestampEl = document.getElementById("dashTimestamp");
      if (timestampEl) {
        timestampEl.textContent = "Sample dataset · Default baseline values restored";
      }
    });
  }

  if (downloadCsvBtn) {
    downloadCsvBtn.addEventListener("click", () => {
      const plot = PLOT_PRESETS[activePlotKey];
      const r = currentReadings;
      const rows = [
        ["Parameter", "Value", "Unit", "Optimal Range", "Plot", "Mode"],
        ["Soil Moisture", r.moisture, "%", "40-60%", plot.crop, "Demonstration"],
        ["Soil Temperature", r.temperature, "C", "20-30 C", plot.crop, "Demonstration"],
        ["Soil pH", r.ph.toFixed(1), "pH", "6.0-7.5", plot.crop, "Demonstration"],
        ["Nitrogen (N)", r.nitrogen, "mg/kg", "40-65", plot.crop, "Demonstration"],
        ["Phosphorus (P)", r.phosphorus, "mg/kg", "20-40", plot.crop, "Demonstration"],
        ["Potassium (K)", r.potassium, "mg/kg", "35-60", plot.crop, "Demonstration"]
      ];

      const csvText = rows.map((row) => row.join(",")).join("\n");
      const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `soil-readings-plot-${activePlotKey.toLowerCase()}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      const timestampEl = document.getElementById("dashTimestamp");
      if (timestampEl) {
        timestampEl.textContent = `Downloaded CSV report for Plot ${activePlotKey} (${plot.crop})`;
      }
    });
  }

  // Initial render using exact default values requested by the assignment
  selectPlot("A");
  const initialTimestamp = document.getElementById("dashTimestamp");
  if (initialTimestamp) {
    initialTimestamp.textContent = "Sample dataset · Default baseline values loaded";
  }
});
