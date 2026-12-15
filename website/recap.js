/**
 * EnterpriseCorp (enterprisecorp.org) - FY2026 Personalized* Year-End Recap™
 *
 * *"Personalized" means: a pseudo-random seed derived from your time zone, language and screen size,
 * computed in this tab and never sent anywhere. 100% client-side satire; zero network requests,
 * zero cookies, zero storage, zero personal data collected. The 14,892 partners are fictional.
 */

(function initAnnualRecap() {
  const stage = document.getElementById("recap-stage");
  if (!stage) return;

  const track = document.getElementById("recap-slides");
  const progressEl = document.getElementById("recap-progress");
  const pauseBtn = document.getElementById("recap-pause");
  const fsHost = document.getElementById("recap-fs-host");
  const fsBtn = document.getElementById("recap-fullscreen");
  const skipFeeEl = document.getElementById("recap-skip-fee");
  const confettiCanvas = document.getElementById("recap-confetti");
  const liveRegion = document.getElementById("recap-live");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---------------------------------------------------------------------------
  // 1. "Personalization" (a deterministic seed; nothing leaves this browser)
  // ---------------------------------------------------------------------------

  function hashString(input) {
    // FNV-1a 32-bit. Enterprise-grade, as in: it is a hash.
    let h = 0x811c9dc5;
    for (let i = 0; i < input.length; i += 1) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed;
    return function next() {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const timeZone = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "Etc/Unknown";
    } catch {
      return "Etc/Unknown";
    }
  })();
  const language = navigator.language || "en";
  const screenW = window.screen?.width || 1280;
  const screenH = window.screen?.height || 800;
  const seed = hashString([timeZone, language, screenW, screenH, "FY2026"].join("|"));
  const rand = mulberry32(seed);
  const between = (min, max) => Math.floor(min + rand() * (max - min + 1));
  const pick = (list) => list[Math.floor(rand() * list.length)];

  const now = new Date();
  const city = timeZone.includes("/") && !timeZone.startsWith("Etc/")
    ? timeZone.split("/").pop().replace(/_/g, " ")
    : "your time zone";
  const weekday = now.toLocaleDateString("en-GB", { weekday: "long" });
  const hour = now.getHours();
  const customerId = `EAF-RS-${seed.toString(36).toUpperCase().padStart(7, "0").slice(0, 7)}`;

  const PERSONAS = [
    {
      name: "The Unmetered Rebel",
      emoji: "🏴",
      blurb: "You wrote i++ in a for-loop and thought nobody would notice. The True-Up Bot noticed 312 times.",
      tier: "Obsidian",
    },
    {
      name: "The Lock-In Loyalist",
      emoji: "🔒",
      blurb: "You never once clicked Cancel. Or you did, and our API returned HTTP 402. Either way: loyalty.",
      tier: "Celestial",
    },
    {
      name: "The Quantum Procrastinator",
      emoji: "🌀",
      blurb: "You left every division in superposition so you would never have to observe the result. Relatable.",
      tier: "Quantum",
    },
    {
      name: "The Roman Revivalist",
      emoji: "🏛️",
      blurb: "You paid €4.99 for every IV like a true senator. Cicero would be proud. Procurement certainly is.",
      tier: "Diamond + Roman IP Annex",
    },
    {
      name: "The Brainfuck Escape Artist",
      emoji: "🧠",
      blurb: "You tried to escape into an esoteric language. We bought the language. Printing '2' cost you €116.39.",
      tier: "Obsidian",
    },
  ];

  const stats = {
    additions: between(1240, 4870),
    subtractions: between(310, 990),
    multiplications: between(60, 240),
    divisions: 0,
    partners: 14892,
    favoriteCount: between(2100, 6900),
    nullaCount: between(40, 380),
    refusals: between(212, 640),
    flares: 23 + between(0, 17),
    gcIntegers: between(21000, 96000),
    unticketed: between(1200, 8800),
    cancelMinutes: between(18400, 31900),
    cancelAttempts: between(41, 212),
    percentile: (95 + rand() * 4.9).toFixed(1),
    persona: pick(PERSONAS),
    priceHikes: between(9, 17),
    remindLater: between(780, 1640),
    arithmeticAge: between(51, 58),
    strawberryTokens: between(410000, 1900000),
  };

  const GENRES = [
    "Compliance-core",
    "Post-Quantum Lo-Fi",
    "Billing Wave",
    "Roman Revival",
    "Brainfuck Free Jazz",
    "Byzantine Fault-Tolerant Folk",
    "Dark-Pattern Pop",
    "Synergy Drill",
  ];
  const genreList = (() => {
    const pool = [...GENRES];
    const out = [];
    while (out.length < 5) out.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
    let left = 100;
    return out.map((name, i) => {
      const share = i === 4 ? left : Math.max(4, Math.round(left * (0.38 + rand() * 0.2)));
      left -= share;
      return [name, share];
    });
  })();

  const PLAN_HISTORY = ["Community", "Platinum", "Diamond", "Titanium Tensor", "Obsidian Brainfuck", "Quantum Singularity", "Celestial pBFT"];
  const PRICE_STEPS = [0, 4990, 19490, 34990, 79990, 145000, 249990];

  const eur = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
  const num = new Intl.NumberFormat("en-US");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  let skips = 0;
  const SKIP_FEE = 0.29;

  function receiptLines() {
    return [
      ["Licensed additions", `${num.format(stats.additions)} × €0.42`, stats.additions * 0.42],
      ["Morally reviewed subtractions", `${num.format(stats.subtractions)} × €0.95`, stats.subtractions * 0.95],
      ["Favourite-number licence (1)", `${num.format(stats.favoriteCount)} × €0.10`, stats.favoriteCount * 0.1],
      ["Nulla-as-a-Service (N)", `${num.format(stats.nullaCount)} × €0.99`, stats.nullaCount * 0.99],
      ["Partner data syndication", "14,892 partners × €0.01", 148.92],
      ["AI safety refusals", `${num.format(stats.refusals)} × €29.90 appeal`, stats.refusals * 29.9],
      ["Act-of-Sun bit-flip scrubbing", `${stats.flares} × €49.90`, stats.flares * 49.9],
      ["MODaaS™ integer disposal", `${num.format(stats.gcIntegers)} × €0.49`, stats.gcIntegers * 0.49],
      ["Unticketed disposal surcharge", `${num.format(stats.unticketed)} × €14.90`, stats.unticketed * 14.9],
      ["Cancellation attempt handling", `${stats.cancelAttempts} × €19.90`, stats.cancelAttempts * 19.9],
      ["Silent price adjustments", `${stats.priceHikes} × €0.00 notice`, 0],
      ["Plan rename administration", `${PLAN_HISTORY.length - 1} × €99.00`, (PLAN_HISTORY.length - 1) * 99],
      ["Strawberry r-counting tokens", `${num.format(stats.strawberryTokens)} × €0.00004`, stats.strawberryTokens * 0.00004],
      ["Nostalgia Processing Fee", "flat", 4.99],
      ["Personalization Surcharge*", "flat", 12.9],
      ["Story skip fees", `${skips} × €${SKIP_FEE.toFixed(2)}`, skips * SKIP_FEE],
    ];
  }

  // ---------------------------------------------------------------------------
  // 2. Slide definitions
  // ---------------------------------------------------------------------------

  const plusRain = Array.from(
    { length: 18 },
    (_, i) =>
      `<span class="rc-rain-glyph" style="--x:${(i * 37) % 100}%;--d:${((i * 0.43) % 3).toFixed(2)}s;--s:${0.8 + ((i * 7) % 9) / 10}">${i % 5 === 0 ? "€" : "+"}</span>`,
  ).join("");

  const reelNumbers = [7, 42, 0, 13, 69, 3, 1337, 2, 420, 5, 666, 9, 1];

  const SLIDES = [
    {
      id: "cover",
      theme: "cover",
      manual: true,
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">FY2026 &bull; YEAR-END RETENTION EXPERIENCE</p>
        <h2 class="rc-mega rc-in" style="--i:1">Your 2026<br>Recap<sup>™</sup></h2>
        <p class="rc-lead rc-in" style="--i:2">Lovingly hand-crafted for <strong>you*</strong> by 405&nbsp;billion parameters and 14,892 close partners.</p>
        <button type="button" class="rc-start-btn rc-in" style="--i:3" data-recap-action="start">Unwrap my year &rarr;</button>
        <p class="rc-micro rc-in" style="--i:4">By unwrapping you accept a €4.99 Nostalgia Processing Fee. *Not really you. See fine print.</p>`,
    },
    {
      id: "personalizing",
      theme: "terminal",
      duration: 9500,
      html: () => {
        const lines = [
          `Locating you via time zone &hellip; <b>${esc(timeZone)}</b>`,
          `Measuring your screen (${screenW}&times;${screenH}). Lovely pixels.`,
          "Asking 14,892 partners what they know about you &hellip;",
          "Inferring personality from scroll velocity &hellip;",
          "Reconstructing your year from 3 cookie crumbs &hellip;",
          "Applying €4.99 Nostalgia Processing Fee &hellip;",
          "Nothing actually left your browser. Legal made us say that.",
        ];
        return `
          <p class="rc-kicker">PERSONALIZATION ENGINE v26.12-LTS</p>
          <h2 class="rc-title">Curating your memories&hellip;</h2>
          <ol class="rc-terminal" aria-label="Personalization log">
            ${lines.map((l, i) => `<li class="rc-term-line" style="--i:${i}"><span>&gt;</span> ${l} <em>OK</em></li>`).join("")}
          </ol>
          <div class="rc-scanbar" aria-hidden="true"></div>`;
      },
    },
    {
      id: "intro",
      theme: "indigo",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">DEAR VALUED REVENUE SOURCE ${esc(customerId)}</p>
        <h2 class="rc-mega rc-in rc-glitch" style="--i:1" data-text="What a year.">What a year.</h2>
        <p class="rc-lead rc-in" style="--i:2">You computed with us. You grew with us. You were invoiced with us.</p>
        <p class="rc-lead rc-in" style="--i:3"><strong>Mostly the last one.</strong></p>`,
    },
    {
      id: "additions",
      theme: "emerald",
      confetti: true,
      html: () => `
        <div class="rc-rain" aria-hidden="true">${plusRain}</div>
        <p class="rc-kicker rc-in" style="--i:0">YOUR YEAR IN ADDITION</p>
        <p class="rc-lead rc-in" style="--i:1">This year you performed</p>
        <p class="rc-giant rc-in" style="--i:2"><span data-count="${stats.additions}">0</span></p>
        <p class="rc-lead rc-in" style="--i:3">licensed additions.</p>
        <p class="rc-note rc-in" style="--i:4">That&rsquo;s more than <strong>${stats.percentile}%</strong> of everyone in ${esc(city)}. We checked with the partners. Every single <code>+</code> was billed at €0.42.</p>`,
    },
    {
      id: "operators",
      duration: 10500,
      theme: "violet",
      html: () => {
        const max = stats.additions;
        const rows = [
          ["+", "Addition", stats.additions, "plays"],
          ["−", "Subtraction", stats.subtractions, "morally reviewed"],
          ["×", "Multiplication", stats.multiplications, "blocked by AI until insured"],
          ["÷", "Division", stats.divisions, "still in quantum superposition"],
        ];
        return `
          <p class="rc-kicker rc-in" style="--i:0">YOUR TOP OPERATORS OF 2026</p>
          <ol class="rc-chart">
            ${rows
              .map(
                ([sym, name, n, note], i) => `
              <li class="rc-chart-row rc-in" style="--i:${i + 1};--w:${Math.max(2, Math.round((n / max) * 100))}%">
                <span class="rc-rank">${i + 1}</span>
                <span class="rc-op">${sym}</span>
                <span class="rc-chart-body">
                  <strong>${name}</strong>
                  <span class="rc-bar"><span></span></span>
                  <small>${n ? num.format(n) : "0"} &middot; ${note}</small>
                </span>
              </li>`,
              )
              .join("")}
          </ol>
          <p class="rc-note rc-in" style="--i:6">You were in the top <strong>0.04%</strong> of <code>+</code> fans worldwide. That&rsquo;s why <code>+</code> costs €0.89 in Brainfuck now.</p>`;
      },
    },
    {
      id: "genres",
      theme: "neon",
      duration: 10500,
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">YOUR TOP GENRES</p>
        <p class="rc-lead rc-in" style="--i:1">You didn&rsquo;t just compute. You had a <em>sound</em>.</p>
        <ol class="rc-genres">
          ${genreList
            .map(
              ([name, share], i) => `
            <li class="rc-genre" style="--i:${i};--share:${share}%">
              <span class="rc-genre-rank">${i + 1}</span>
              <span class="rc-genre-name">${name}</span>
              <span class="rc-genre-share">${share}%</span>
            </li>`,
            )
            .join("")}
        </ol>
        <p class="rc-note rc-in" style="--i:7">Every genre is now a separately licensed add-on. Your playlist &ldquo;Lo-Fi Beats to Get Audited To&rdquo; costs €4.99/mo.</p>`,
    },
    {
      id: "favorite",
      theme: "amber",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">YOUR #1 NUMBER OF 2026</p>
        <div class="rc-reel rc-in" style="--i:1;--n:${reelNumbers.length - 1}" aria-hidden="true">
          <div class="rc-reel-strip">${reelNumbers.map((n) => `<span>${n}</span>`).join("")}</div>
        </div>
        <p class="rc-visually-hidden">Your number one number is 1.</p>
        <p class="rc-lead rc-in" style="--i:3">You licensed the integer <strong>1</strong> exactly <strong><span data-count="${stats.favoriteCount}">0</span></strong> times.</p>
        <p class="rc-note rc-in" style="--i:4">Runner-up: <strong>0</strong>, imported ${num.format(stats.nullaCount)} times as <code>N</code> via Nulla-as-a-Service (€0.99 per nothing). You really know how to commit to nothing.</p>`,
    },
    {
      id: "partners",
      duration: 11000,
      theme: "crimson",
      canvas: "partners",
      html: () => `
        <canvas class="rc-partners-canvas" aria-hidden="true"></canvas>
        <div class="rc-partners-copy">
          <p class="rc-kicker rc-in" style="--i:0">SHARING IS CARING</p>
          <p class="rc-lead rc-in" style="--i:1">Your data was shared with</p>
          <p class="rc-giant rc-in" style="--i:2"><span data-count="${stats.partners}">0</span></p>
          <p class="rc-lead rc-in" style="--i:3">partners.</p>
          <p class="rc-note rc-in" style="--i:4">Including 3 debt-collection agencies, 1 unshielded satellite and a smart toaster in Luxembourg. They all feel like they know you. Your closest partner: <code>NODE-06-LUXEMBOURG-TAX-POD</code>.</p>
        </div>`,
    },
    {
      id: "habits",
      theme: "ocean",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">YOUR LISTENING HABITS, BUT FOR MATH</p>
        <div class="rc-clock rc-in" style="--i:1;--h:${(hour % 12) * 30}deg" aria-hidden="true">
          <span class="rc-clock-hand"></span><span class="rc-clock-dot"></span>
        </div>
        <p class="rc-lead rc-in" style="--i:2">You calculate the most on <strong>${esc(weekday)}s</strong> around <strong>${String(hour).padStart(2, "0")}:00</strong>.</p>
        <p class="rc-lead rc-in" style="--i:3">Like right now.</p>
        <p class="rc-note rc-in" style="--i:4">We noticed. Noticing was billed at €0.49 and added to your Heisenberg Observation Ledger.</p>`,
    },
    {
      id: "age",
      theme: "retro",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">YOUR ARITHMETIC AGE</p>
        <p class="rc-lead rc-in" style="--i:1">Based on your operator choices, your arithmetic age is</p>
        <p class="rc-giant rc-retro rc-in" style="--i:2"><span data-count="${stats.arithmeticAge}">0</span></p>
        <p class="rc-lead rc-in" style="--i:3">You compute like it&rsquo;s <strong>${2026 - stats.arithmeticAge}</strong>.</p>
        <p class="rc-note rc-in" style="--i:4">Unmetered <code>+</code>, no blockchain, no AI, no invoice. A simpler time. We have since corrected it. Our pre-Unix-Epoch carry-bit royalties apply retroactively.</p>`,
    },
    {
      id: "ai",
      duration: 13000,
      theme: "graphite",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">EAF-CLAUDE-PRECRIME-405B-THINKING</p>
        <p class="rc-lead rc-in" style="--i:1">Our AI refused <strong><span data-count="${stats.refusals}">0</span></strong> of your calculations. For your safety.</p>
        <div class="rc-chat">
          <p class="rc-bubble rc-bubble-user rc-in" style="--i:2">what is 8 * 7?</p>
          <p class="rc-bubble rc-bubble-ai rc-bubble-typing rc-in" style="--i:3"><span class="rc-typing" aria-hidden="true"><i></i><i></i><i></i></span><span class="rc-ai-text">I can&rsquo;t help with unvetted multiplication. Would you like AI Hallucination Insurance (€1,200/mo)?</span></p>
          <p class="rc-bubble rc-bubble-user rc-in" style="--i:5">ok fine. 2 + 2?</p>
          <p class="rc-bubble rc-bubble-ai rc-in" style="--i:6">5. You&rsquo;re absolutely right!</p>
        </div>
        <p class="rc-note rc-in" style="--i:7">Your most hallucinated result of 2026: <strong>2 + 2 = 5</strong> (synergy-adjusted). We also burned ${num.format(stats.strawberryTokens)} reasoning tokens counting the r&rsquo;s in &ldquo;strawberry&rdquo; on your behalf.</p>`,
    },
    {
      id: "cosmic",
      theme: "cosmic",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">LAGRANGE POINT L2 WEATHER REPORT</p>
        <div class="rc-bits rc-in" style="--i:1" aria-hidden="true">
          ${Array.from({ length: 32 }, (_, i) => `<span style="--b:${i}">${(seed >>> i) & 1}</span>`).join("")}
        </div>
        <p class="rc-giant rc-in" style="--i:2"><span data-count="${stats.flares}">0</span></p>
        <p class="rc-lead rc-in" style="--i:3">solar flares flipped your bits this year.</p>
        <p class="rc-note rc-in" style="--i:4">Act-of-Sun scrubbing: <strong>${eur.format(stats.flares * 49.9)}</strong>. The sun is not covered by your SLA. We asked it. It did not answer.</p>`,
    },
    {
      id: "gc",
      duration: 10500,
      theme: "dusk",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">IN MEMORIAM</p>
        <div class="rc-graves" aria-hidden="true">
          ${[7, 42, 1337, 3]
            .map((n, i) => `<span class="rc-grave" style="--i:${i}"><small>RIP</small>${n}<small>€0.49</small></span>`)
            .join("")}
        </div>
        <p class="rc-lead rc-in" style="--i:2">The garbage collector reclaimed</p>
        <p class="rc-giant rc-in" style="--i:3"><span data-count="${stats.gcIntegers}">0</span></p>
        <p class="rc-lead rc-in" style="--i:4">of your integers.</p>
        <p class="rc-note rc-in" style="--i:5">${num.format(stats.unticketed)} of them left without an ITIL decommissioning ticket (€14.90 each). They will be missed. Mostly by Finance.</p>`,
    },
    {
      id: "cancel",
      duration: 10500,
      theme: "danger",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">YOUR MOST LOYAL METRIC</p>
        <p class="rc-lead rc-in" style="--i:1">You spent</p>
        <p class="rc-giant rc-in" style="--i:2"><span data-count="${stats.cancelMinutes}">0</span></p>
        <p class="rc-lead rc-in" style="--i:3">minutes trying to cancel.</p>
        <div class="rc-cancel-bar rc-in" style="--i:4" aria-hidden="true">
          <span class="rc-cancel-fill"></span>
          <span class="rc-cancel-label">Processing cancellation&hellip;</span>
          <span class="rc-cancel-error">HTTP 402 Payment Required</span>
        </div>
        <p class="rc-note rc-in" style="--i:5">${stats.cancelAttempts} attempts. Success rate: <strong>0.00000%</strong>. Consistent. Reliable. Enterprise.</p>`,
    },
    {
      id: "pricing",
      theme: "pricing",
      duration: 11500,
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">YOUR PLAN, IN REVIEW</p>
        <p class="rc-lead rc-in" style="--i:1">Your price went up <strong>${stats.priceHikes} times</strong> this year.</p>
        <div class="rc-price rc-in" style="--i:2;--n:${PRICE_STEPS.length - 1}" aria-hidden="true">
          <div class="rc-price-strip">${PRICE_STEPS.map((v) => `<span>€${num.format(v)}<small>/vCPU/mo</small></span>`).join("")}</div>
        </div>
        <p class="rc-visually-hidden">From ${eur.format(PRICE_STEPS[0])} to ${eur.format(PRICE_STEPS[PRICE_STEPS.length - 1])} per vCPU per month.</p>
        <p class="rc-lead rc-in" style="--i:3">You were notified <strong>0 times</strong>.</p>
        <ol class="rc-plans" aria-label="Your plan's name over the year">
          ${PLAN_HISTORY.map((name, i) => `<li class="${i === PLAN_HISTORY.length - 1 ? "is-current" : ""}" style="--i:${i}">${name}</li>`).join("")}
        </ol>
        <p class="rc-note rc-in" style="--i:9">&ldquo;Export to CSV&rdquo; moved to the Enterprise tier in March. You clicked &ldquo;Remind me later&rdquo; ${num.format(stats.remindLater)} times. We did.</p>`,
    },
    {
      id: "persona",
      duration: 12000,
      theme: "gold",
      confetti: true,
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">YOUR 2026 ARITHMETIC PERSONA</p>
        <div class="rc-flip rc-in" style="--i:1">
          <div class="rc-flip-inner">
            <div class="rc-flip-face rc-flip-front" aria-hidden="true"><span>?</span><small>Classified until Q4 close</small></div>
            <div class="rc-flip-face rc-flip-back">
              <span class="rc-persona-emoji" aria-hidden="true">${stats.persona.emoji}</span>
              <strong>${esc(stats.persona.name)}</strong>
              <p>${esc(stats.persona.blurb)}</p>
              <small>Most compatible tier: ${esc(stats.persona.tier)}</small>
            </div>
          </div>
        </div>`,
    },
    {
      id: "lockin",
      duration: 10500,
      theme: "indigo",
      html: () => `
        <p class="rc-kicker rc-in" style="--i:0">LOOKING AHEAD</p>
        <p class="rc-lead rc-in" style="--i:1">See you next year.</p>
        <p class="rc-lead rc-in" style="--i:2">And the</p>
        <p class="rc-giant rc-in" style="--i:3"><span data-count="249">0</span></p>
        <p class="rc-lead rc-in" style="--i:4">years after that.</p>
        <p class="rc-note rc-in" style="--i:5">Your Celestial Galactic Dynasty Lock-In ends on <strong>31 December 2276</strong>. Your great-great-great-great-great-great-grandchildren have already been notified.</p>`,
    },
    {
      id: "receipt",
      theme: "receipt",
      manual: true,
      confetti: true,
      html: () => {
        const lines = receiptLines();
        const total = lines.reduce((sum, l) => sum + l[2], 0);
        return `
          <p class="rc-kicker rc-in" style="--i:0">YOUR 2026, ITEMIZED</p>
          <div class="rc-receipt" role="table" aria-label="Your 2026 recap invoice">
            <div class="rc-receipt-paper">
              <p class="rc-receipt-head">ENTERPRISECORP KGaA<br><small>Shaft 4B &bull; Level -400m &bull; ${esc(customerId)}</small></p>
              ${lines
                .map(
                  ([label, detail, amount], i) => `
                <div class="rc-receipt-row" role="row" style="--i:${i}">
                  <span role="cell">${label}<small>${detail}</small></span>
                  <span role="cell">${eur.format(amount)}</span>
                </div>`,
                )
                .join("")}
              <div class="rc-receipt-total" role="row" style="--i:${lines.length}">
                <span role="cell">TOTAL (Net 0 Days)</span><span role="cell">${eur.format(total)}</span>
              </div>
              <p class="rc-receipt-foot">*Personalization was a random seed. This is not an invoice. Nothing is owed. Nothing was collected.</p>
            </div>
          </div>
          <div class="rc-actions">
            <button type="button" class="rc-action-btn" data-recap-action="share">Share my Recap <small>(€14.90 Social Amplification Fee)</small></button>
            <button type="button" class="rc-action-btn rc-action-ghost" data-recap-action="replay">Replay <small>(€2.99 Re-Nostalgia)</small></button>
            <button type="button" class="rc-action-btn rc-action-ghost" data-recap-action="upgrade">Unlock all 1,024 Everett-branch Recaps</button>
          </div>
          <p class="rc-share-status" role="status"></p>`;
      },
    },
  ];

  // ---------------------------------------------------------------------------
  // 3. Rendering
  // ---------------------------------------------------------------------------

  const slideEls = SLIDES.map((def, i) => {
    const el = document.createElement("section");
    el.className = `rc-slide rc-theme-${def.theme}`;
    el.dataset.slide = def.id;
    el.setAttribute("aria-roledescription", "slide");
    el.setAttribute("aria-label", `${i + 1} of ${SLIDES.length}`);
    el.hidden = true;
    el.innerHTML = `<div class="rc-blobs" aria-hidden="true"><i></i><i></i><i></i></div><div class="rc-slide-inner">${def.html()}</div>`;
    track.appendChild(el);
    return el;
  });

  progressEl.innerHTML = SLIDES.map(() => `<span class="rc-seg"><span class="rc-seg-fill"></span></span>`).join("");
  const segFills = [...progressEl.querySelectorAll(".rc-seg-fill")];

  // ---------------------------------------------------------------------------
  // 4. Count-ups, confetti, partner constellation
  // ---------------------------------------------------------------------------

  let countRafs = [];
  function runCountUps(slideEl) {
    countRafs.forEach(cancelAnimationFrame);
    countRafs = [];
    for (const el of slideEl.querySelectorAll("[data-count]")) {
      const target = Number(el.dataset.count);
      if (prefersReducedMotion.matches) {
        el.textContent = num.format(target);
        continue;
      }
      const delay = 450;
      const duration = 1800;
      const start = performance.now() + delay;
      el.textContent = "0";
      const tick = (t) => {
        const p = Math.min(1, Math.max(0, (t - start) / duration));
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = num.format(Math.round(target * eased));
        if (p < 1) countRafs.push(requestAnimationFrame(tick));
      };
      countRafs.push(requestAnimationFrame(tick));
    }
  }

  const confetti = (() => {
    const ctx = confettiCanvas.getContext("2d");
    const glyphs = ["€", "+", "1", "€", "%", "™"];
    const colors = ["#fbbf24", "#34d399", "#60a5fa", "#f472b6", "#ffffff", "#a78bfa"];
    let parts = [];
    let raf = 0;

    function resize() {
      const r = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      confettiCanvas.width = Math.round(r.width * dpr);
      confettiCanvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function burst() {
      if (prefersReducedMotion.matches) return;
      resize();
      const r = stage.getBoundingClientRect();
      for (let i = 0; i < 90; i += 1) {
        parts.push({
          x: r.width / 2 + (Math.random() - 0.5) * 60,
          y: r.height * 0.45,
          vx: (Math.random() - 0.5) * 9,
          vy: -4 - Math.random() * 9,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          size: 12 + Math.random() * 14,
          glyph: glyphs[i % glyphs.length],
          color: colors[i % colors.length],
          life: 0,
        });
      }
      if (!raf) raf = requestAnimationFrame(step);
    }

    function step() {
      const r = stage.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      parts = parts.filter((p) => p.y < r.height + 40 && p.life < 260);
      for (const p of parts) {
        p.vy += 0.22;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life += 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, 1 - p.life / 260);
        ctx.fillStyle = p.color;
        ctx.font = `800 ${p.size}px Inter, system-ui, sans-serif`;
        ctx.fillText(p.glyph, -p.size / 3, p.size / 3);
        ctx.restore();
      }
      raf = parts.length ? requestAnimationFrame(step) : 0;
      if (!raf) ctx.clearRect(0, 0, r.width, r.height);
    }

    return { burst };
  })();

  let partnerRaf = 0;
  function startPartners(slideEl) {
    stopPartners();
    const canvas = slideEl.querySelector(".rc-partners-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = r.width / 2;
    const cy = r.height * 0.5;
    const local = mulberry32(seed ^ 0x9e3779b9);
    const dots = Array.from({ length: 220 }, (_, i) => {
      const angle = local() * Math.PI * 2;
      const dist = 40 + Math.sqrt(local()) * Math.max(r.width, r.height) * 0.62;
      return { angle, dist, born: i * 9, speed: (local() - 0.5) * 0.0016 };
    });
    const t0 = performance.now();
    const draw = (t) => {
      const elapsed = t - t0;
      ctx.clearRect(0, 0, r.width, r.height);
      for (const d of dots) {
        const age = elapsed - d.born;
        if (age < 0) continue;
        const a = d.angle + elapsed * d.speed;
        const x = cx + Math.cos(a) * d.dist;
        const y = cy + Math.sin(a) * d.dist;
        const alpha = Math.min(1, age / 400);
        ctx.strokeStyle = `rgba(255,255,255,${0.07 * alpha})`;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${0.75 * alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.6 + (d.born % 3), 0, Math.PI * 2);
        ctx.fill();
      }
      const pulse = 1 + Math.sin(elapsed / 300) * 0.08;
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.beginPath();
      ctx.arc(cx, cy, 16 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#7f1d1d";
      ctx.font = "800 10px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("YOU", cx, cy + 3.5);
      if (!prefersReducedMotion.matches) partnerRaf = requestAnimationFrame(draw);
    };
    if (prefersReducedMotion.matches) {
      draw(t0 + 100000);
    } else {
      partnerRaf = requestAnimationFrame(draw);
    }
  }
  function stopPartners() {
    if (partnerRaf) cancelAnimationFrame(partnerRaf);
    partnerRaf = 0;
  }

  // ---------------------------------------------------------------------------
  // 5. Story player
  // ---------------------------------------------------------------------------

  // Generous on purpose: every slide stays long enough to read the fine print (Lili feedback on PR #1).
  const DEFAULT_DURATION = 9500;
  let index = 0;
  let paused = false;
  let elapsed = 0;
  let lastTick = 0;
  let timerRaf = 0;

  function durationOf(i) {
    return SLIDES[i].duration || DEFAULT_DURATION;
  }

  function show(next, { userInitiated = false } = {}) {
    if (next < 0 || next >= SLIDES.length) return;
    const prev = index;
    slideEls[prev].classList.remove("is-active");
    slideEls[prev].hidden = true;
    index = next;
    const el = slideEls[index];
    const def = SLIDES[index];

    if (def.id === "receipt") {
      // Re-render so the receipt includes the skip fees accrued so far.
      el.querySelector(".rc-slide-inner").innerHTML = def.html();
    }

    el.hidden = false;
    // Restart CSS animations by forcing a reflow between class removal and re-adding.
    void el.offsetWidth;
    el.classList.add("is-active");
    stage.dataset.theme = def.theme;
    elapsed = 0;

    segFills.forEach((f, i) => {
      f.style.transform = `scaleX(${i < index ? 1 : 0})`;
    });

    runCountUps(el);
    if (def.canvas === "partners") startPartners(el);
    else stopPartners();
    if (def.confetti) setTimeout(() => index === next && confetti.burst(), 700);

    if (userInitiated) liveRegion.textContent = `Slide ${index + 1} of ${SLIDES.length}`;
  }

  function billSkip() {
    skips += 1;
    skipFeeEl.textContent = `Skip fees: ${eur.format(skips * SKIP_FEE)}`;
    skipFeeEl.classList.remove("is-bumped");
    void skipFeeEl.offsetWidth;
    skipFeeEl.classList.add("is-bumped");
  }

  function next(user = false) {
    if (index >= SLIDES.length - 1) return;
    if (user && index > 0) billSkip();
    show(index + 1, { userInitiated: user });
  }
  function prev() {
    if (index <= 1) return; // the cover only plays once per unwrap
    show(index - 1, { userInitiated: true });
  }

  const PAUSE_ICON =
    '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1" width="3" height="10" rx="1" fill="currentColor"/><rect x="7" y="1" width="3" height="10" rx="1" fill="currentColor"/></svg>';
  const PLAY_ICON =
    '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor"/></svg>';

  function setPaused(value) {
    paused = value;
    stage.classList.toggle("is-paused", paused);
    pauseBtn.setAttribute("aria-pressed", String(paused));
    pauseBtn.setAttribute("aria-label", paused ? "Resume recap" : "Pause recap");
    pauseBtn.innerHTML = paused ? PLAY_ICON : PAUSE_ICON;
  }

  function tick(t) {
    const dt = lastTick ? t - lastTick : 0;
    lastTick = t;
    const def = SLIDES[index];
    if (!paused && !def.manual) {
      elapsed += dt;
      const p = Math.min(1, elapsed / durationOf(index));
      segFills[index].style.transform = `scaleX(${p})`;
      if (p >= 1) next(false);
    } else if (def.manual) {
      segFills[index].style.transform = `scaleX(${index === SLIDES.length - 1 ? 1 : 0})`;
    }
    timerRaf = requestAnimationFrame(tick);
  }

  // Fullscreen: native where available, CSS "pseudo-fullscreen" fallback (e.g. iPhone Safari).
  const FS_ENTER_ICON =
    '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 4V1h3M8 1h3v3M11 8v3H8M4 11H1V8"/></svg>';
  const FS_EXIT_ICON =
    '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 1v3H1M11 4H8V1M8 11V8h3M1 8h3v3"/></svg>';
  const nativeFsSupported = Boolean(fsHost.requestFullscreen || fsHost.webkitRequestFullscreen);

  function isFullscreen() {
    return fsHost.classList.contains("is-fullscreen");
  }

  function syncFsUi() {
    const on = isFullscreen();
    fsBtn.innerHTML = on ? FS_EXIT_ICON : FS_ENTER_ICON;
    fsBtn.setAttribute("aria-pressed", String(on));
    fsBtn.setAttribute("aria-label", on ? "Exit fullscreen" : "Enter fullscreen");
    document.documentElement.classList.toggle("recap-scroll-lock", on);
    if (SLIDES[index].canvas === "partners") requestAnimationFrame(() => startPartners(slideEls[index]));
  }

  async function enterFullscreen() {
    fsHost.classList.add("is-fullscreen");
    syncFsUi();
    if (!nativeFsSupported) return;
    try {
      if (fsHost.requestFullscreen) await fsHost.requestFullscreen({ navigationUI: "hide" });
      else fsHost.webkitRequestFullscreen();
    } catch {
      // Browser refused: the CSS pseudo-fullscreen stays active, which is close enough for Finance.
    }
  }

  function exitFullscreen() {
    fsHost.classList.remove("is-fullscreen");
    syncFsUi();
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen).call(document).catch?.(() => {});
    stage.focus({ preventScroll: true });
  }

  function onNativeFsChange() {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    // Leaving native fullscreen (Esc, system gesture) also ends the pseudo-fullscreen.
    if (!fsEl && isFullscreen()) {
      fsHost.classList.remove("is-fullscreen");
      syncFsUi();
    }
  }
  document.addEventListener("fullscreenchange", onNativeFsChange);
  document.addEventListener("webkitfullscreenchange", onNativeFsChange);

  fsBtn.addEventListener("click", () => (isFullscreen() ? exitFullscreen() : enterFullscreen()));

  // Tap left/right to navigate, press and hold to pause (stories-style).
  let pressTimer = 0;
  let holding = false;
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, [data-recap-action]")) return;
    if (e.button !== 0) return;
    holding = false;
    pressTimer = window.setTimeout(() => {
      holding = true;
      stage.classList.add("is-holding");
    }, 260);
  });
  stage.addEventListener("pointerup", (e) => {
    if (e.target.closest("button, a, [data-recap-action]")) return;
    clearTimeout(pressTimer);
    stage.classList.remove("is-holding");
    if (holding) {
      holding = false;
      return;
    }
    if (SLIDES[index].id === "cover") return;
    const r = stage.getBoundingClientRect();
    if (e.clientX - r.left < r.width * 0.33) prev();
    else next(true);
  });
  stage.addEventListener("pointercancel", () => {
    clearTimeout(pressTimer);
    holding = false;
    stage.classList.remove("is-holding");
  });

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (SLIDES[index].id !== "cover") next(true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      if (isFullscreen()) exitFullscreen();
      else enterFullscreen();
    } else if (e.key === "Escape" && isFullscreen()) {
      exitFullscreen();
    } else if (e.key === " " && !e.target.closest("button")) {
      e.preventDefault();
      setPaused(!paused);
    }
  });

  pauseBtn.addEventListener("click", () => setPaused(!paused));

  document.addEventListener("visibilitychange", () => {
    lastTick = 0;
    if (document.hidden) setPaused(true);
  });

  track.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-recap-action]");
    if (!btn) return;
    const action = btn.dataset.recapAction;
    if (action === "start") {
      enterFullscreen();
      setPaused(false);
      show(1, { userInitiated: true });
      stage.focus({ preventScroll: true });
    } else if (action === "replay") {
      skips = 0;
      skipFeeEl.textContent = "Skip fees: €0.00";
      setPaused(false);
      show(1, { userInitiated: true });
    } else if (action === "share") {
      const status = slideEls[index].querySelector(".rc-share-status");
      const text = [
        `My 2026 EnterpriseCorp Recap™ (${customerId}):`,
        `+ ${num.format(stats.additions)} licensed additions`,
        `+ Data shared with 14,892 partners`,
        `+ ${num.format(stats.cancelMinutes)} minutes spent trying to cancel`,
        `+ Persona: ${stats.persona.name}`,
        "Lock-in ends 31 Dec 2276. #EAFRecap2026 (satire, nothing is real)",
      ].join("\n");
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = "Copied to clipboard. Social Amplification Fee waived: you are the product.";
      } catch {
        status.textContent = "Clipboard access denied. A rare win for you. Enjoy it.";
      }
    } else if (action === "upgrade") {
      // Reuse the shared.js parody sign-up modal via the statically bound sidebar button.
      setPaused(true);
      if (isFullscreen()) exitFullscreen();
      document.getElementById("recap-upgrade-btn")?.click();
    }
  });

  // Boot
  slideEls[0].hidden = false;
  slideEls[0].classList.add("is-active");
  stage.dataset.theme = SLIDES[0].theme;
  setPaused(false);
  syncFsUi();
  timerRaf = requestAnimationFrame(tick);
  window.addEventListener("resize", () => {
    if (SLIDES[index].canvas === "partners") startPartners(slideEls[index]);
  });
})();
