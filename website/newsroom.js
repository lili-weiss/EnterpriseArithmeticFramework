/**
 * EnterpriseCorp (enterprisecorp.org) - Newsroom Live Corporate & Space-Weather Ticker
 * 100% client-side satire; zero network requests.
 */

(function initNewsroomWire() {
  const WIRE_HEADLINES = [
    {
      tag: "SENATE M&A CLOSED",
      html: "EnterpriseCorp acquires <code>I, V, X, L, C, D, M</code>. Movie copyright footers and Super Bowl broadcasts enter €1,999/mo Roman IP Annex; <code>IV</code> needs a €4.99 change request.",
    },
    {
      tag: "PLUTONIUM LAUNCH",
      html: "1,024 fictional Everett branches enrolled at €1,290,000/vCPU/mo, 500-year Tectonic Lock-In. <code>--consider</code> bills €10.24 for a submitted idea without calculating it. Only one JVM actually runs.",
    },
    {
      tag: "NULLA IPO",
      html: "EnterpriseCorp launches Nulla-as-a-Service: €499/mo and €0.99 per <code>N</code>. CFO confirms the company has successfully monetized nothing without reducing its valuation.",
    },
    {
      tag: "WEBCAM PROJECT CANCELLED",
      html: "Engineering declines Biometric Abacus Webcam Scanner. No cameras, microphones, Zoom access, or finger detection exist; the €5,847-per-digit tariff survives only as a fictional sales-deck joke.",
    },
    {
      tag: "M&A CLOSING",
      html: "EnterpriseCorp completes hostile buyout of all 8 ASCII Brainfuck tokens (<code>+-&lt;&gt;[].,</code>); printing <code>'2'</code> now yields €116.39 in high-margin overages.",
    },
    {
      tag: "SOLAR WEATHER",
      html: "400 GeV Iron-56 ion strikes unshielded <code>NODE-04-LAGRANGE-L2-ORBITAL</code> (Bit #15 flipped <code>33 &rarr; 32801</code>); outvoted 6/7 &amp; €49.90 Act-of-Sun fee billed to client.",
    },
    {
      tag: "BYZANTINE COURT",
      html: "<code>NODE-06-LUXEMBOURG-TAX-POD</code> caught attempting to embezzle <code>+1337</code> on <code>7 * 6</code>; €250,000 stake retained by EnterpriseCorp, €29.00 tribunal fee invoiced.",
    },
    {
      tag: "AI PRE-CRIME",
      html: "<code>EAF-GPT-Ethics-70B</code> blocks unauthorized <code>8 * 7</code> trajectory multiplication until client purchases €1,200/mo Insurance + €29.90 'Star Trek Novel' override.",
    },
    {
      tag: "TRUE-UP BOT",
      html: "Automated GitHub Actions governance scanner flags rogue <code>QuickMathHelper.java</code> PR containing <code>i++</code> and <code>a + b</code>; €258,412.19 Net-0 counter-invoice issued.",
    },
    {
      tag: "STRAWBERRY LABS",
      html: "405B Thinking Model burns 8,450 reasoning tokens (€0.34 billed) at 350°F oven temp to certify that <em>'strawberry'</em> contains zero letter <code>'p'</code>s.",
    },
    {
      tag: "IDE FINOPS",
      html: "Series-D FinTech developer leaves IntelliJ Variables pane open over <code>QuantumSuperpositionInteger</code>; 30,000 <code>toString()</code> collapses generate €435,000 Q4 windfall.",
    },
    {
      tag: "SEC / IT OPS",
      html: "Internal IT denies rumors that <code>internal-sales-deck-CONFIDENTIAL.html</code> was accidentally exposed in navbar; reminds staff Document Shredder costs €9,490/mo.",
    },
  ];

  const feedEl = document.getElementById("live-wire-feed");
  const toggleBtn = document.getElementById("toggle-wire-btn");
  const injectBtn = document.getElementById("inject-wire-btn");
  const quoteEafqEl = document.getElementById("quote-eafq");
  const quoteSolarEl = document.getElementById("quote-solar");

  if (!feedEl) return;

  let wireCursor = 0;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sharePrice = 42069.18;
  let solarFlips = 23;

  function formatUtcTimestamp() {
    const now = new Date();
    return now.toISOString().replace("T", " ").slice(0, 19) + " UTC";
  }

  function prependWireDispatch(item) {
    const li = document.createElement("li");
    li.className = "wire-item";

    const timeEl = document.createElement("time");
    timeEl.textContent = `[${formatUtcTimestamp()}] :: ${item.tag}`;

    const bodyEl = document.createElement("div");
    bodyEl.innerHTML = item.html;

    li.appendChild(timeEl);
    li.appendChild(bodyEl);
    feedEl.prepend(li);

    while (feedEl.children.length > 12) {
      feedEl.removeChild(feedEl.lastElementChild);
    }
  }

  // Seed initial 4 dispatches
  for (let i = 0; i < 4; i += 1) {
    prependWireDispatch(WIRE_HEADLINES[wireCursor % WIRE_HEADLINES.length]);
    wireCursor += 1;
  }

  function syncPauseButton() {
    toggleBtn.setAttribute("aria-pressed", String(paused));
    toggleBtn.textContent = paused ? "Resume Ticker" : "Pause Ticker";
  }
  syncPauseButton();

  toggleBtn.addEventListener("click", () => {
    paused = !paused;
    syncPauseButton();
  });

  injectBtn.addEventListener("click", () => {
    prependWireDispatch(WIRE_HEADLINES[wireCursor % WIRE_HEADLINES.length]);
    wireCursor += 1;
  });

  setInterval(() => {
    if (paused) return;
    prependWireDispatch(WIRE_HEADLINES[wireCursor % WIRE_HEADLINES.length]);
    wireCursor += 1;

    sharePrice += 14.5 + Math.random() * 49.9;
    solarFlips += 1;
    if (quoteEafqEl) {
      quoteEafqEl.textContent = `€${sharePrice.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }
    if (quoteSolarEl) {
      quoteSolarEl.textContent = `${solarFlips} flips/hr`;
    }
  }, 4800);
})();
