/**
 * EnterpriseCorp (enterprisecorp.org) - Shared Multi-Page Navbar & 2026 Dark-Pattern Suite
 * 100% client-side comedy/satire: zero real cookies, zero network requests, zero personal data collected.
 */

(function initEnterpriseShared() {
  // Update this single constant to point every GitHub link across all pages at your published repo:
  const GITHUB_REPO_URL = "https://github.com/lili-weiss/EnterpriseArithmeticFramework";

  const TIER_CATALOG = {
    COMMUNITY: {
      code: "COMMUNITY-OPEN-CORE-TRAP",
      ratePerVcpu: 0,
      quorumNodes: 1,
      lockInLabel: "No Lock-In (€2,500 Exit Audit)",
      lockInMonths: 1,
      hasGas: false,
      perOpFee: 0.42,
      defaultDisplayMonthly: 2990.0,
    },
    PLATINUM: {
      code: "PLATINUM-MEMENTO-LTS",
      ratePerVcpu: 4990,
      quorumNodes: 1,
      lockInLabel: "36-Month Lock-In",
      lockInMonths: 36,
      hasGas: true,
      perOpFee: 0.95,
      defaultDisplayMonthly: 64890.0,
    },
    DIAMOND: {
      code: "DIAMOND-SUBZERO-ZKP",
      ratePerVcpu: 19490,
      quorumNodes: 1,
      lockInLabel: "60-Month Lock-In",
      lockInMonths: 60,
      hasGas: true,
      perOpFee: 2.35,
      defaultDisplayMonthly: 248912.5,
    },
    TITANIUM: {
      code: "TITANIUM-H200-TENSOR",
      ratePerVcpu: 34990,
      quorumNodes: 1,
      lockInLabel: "84-Month Non-Cancellable",
      lockInMonths: 84,
      hasGas: true,
      perOpFee: 4.8,
      defaultDisplayMonthly: 492118.2,
    },
    OBSIDIAN: {
      code: "OBSIDIAN-BRAINFUCK-VM",
      ratePerVcpu: 79990,
      quorumNodes: 1,
      lockInLabel: "96-Month Anti-Fork Covenant",
      lockInMonths: 96,
      hasGas: true,
      perOpFee: 11.4,
      defaultDisplayMonthly: 1128450.8,
    },
    QUANTUM: {
      code: "QUANTUM-SINGULARITY-HILBERT",
      ratePerVcpu: 145000,
      quorumNodes: 1,
      lockInLabel: "99-Year Lock-In (or Heat Death)",
      lockInMonths: 99 * 12,
      hasGas: true,
      perOpFee: 15.2,
      defaultDisplayMonthly: 2089412.4,
    },
    CELESTIAL: {
      code: "CELESTIAL-PBFT-COSMIC",
      ratePerVcpu: 249990,
      quorumNodes: 7,
      lockInLabel: "250-Year Galactic Dynasty",
      lockInMonths: 250 * 12,
      hasGas: true,
      perOpFee: 22.6,
      defaultDisplayMonthly: 19829618.48,
    },
    PLUTONIUM: {
      code: "PLUTONIUM-MULTIVERSE",
      ratePerVcpu: 1290000,
      quorumNodes: 7,
      multiverseBranches: 1024,
      lockInLabel: "500-Year Tectonic Lock-In",
      lockInMonths: 500 * 12,
      hasGas: true,
      perOpFee: 22.6,
      defaultDisplayMonthly: (4 * 7 * 1024 * 1290000 + 499 + 1200) * 1.18 * 1.19,
    },
  };

  const eurFormatter = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const intFormatter = new Intl.NumberFormat("en-US");

  function formatCompactEur(amount) {
    if (amount >= 1_000_000_000_000) {
      return `€${(amount / 1_000_000_000_000).toFixed(2)} Trillion`;
    }
    if (amount >= 1_000_000_000) {
      return `€${(amount / 1_000_000_000).toFixed(2)} Billion`;
    }
    if (amount >= 1_000_000) {
      return `€${(amount / 1_000_000).toFixed(2)} Million`;
    }
    return eurFormatter.format(amount);
  }

  // Shared range slider helper per modern-web-guidance slider
  function syncRangeSliderCssVars(slider, humanValueText) {
    slider.style.setProperty("--attr-min", slider.min || "0");
    slider.style.setProperty("--attr-max", slider.max || "100");
    slider.style.setProperty("--control-value", slider.value);
    if (humanValueText) {
      slider.setAttribute("aria-valuetext", humanValueText);
    }
  }

  // Live checkout state shared with app.js
  const checkoutState = {
    tierKey: "CELESTIAL",
    baseMonthlyEur: TIER_CATALOG.CELESTIAL.defaultDisplayMonthly,
    onPresetTierSelected: null,
    buildCurrentInvoiceData: null,
  };

  // Safe sessionStorage wrapper (strictly ephemeral tab state so refresh isn't annoying; zero tracking)
  function getSessionFlag(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function setSessionFlag(key, val) {
    try {
      window.sessionStorage.setItem(key, val);
    } catch {
      // Ignore in restricted sandboxes
    }
  }

  function clearAllDarkPatternFlags() {
    for (const k of ["eaf_cookie_seen", "eaf_exit_seen", "eaf_fomo_muted"]) {
      try {
        window.sessionStorage.removeItem(k);
      } catch {
        // Ignore
      }
    }
  }

  // ==========================================================================
  // 1. Wire All GitHub Links
  // ==========================================================================
  function wireGithubLinks(root = document) {
    for (const el of root.querySelectorAll(".js-github-link")) {
      el.href = GITHUB_REPO_URL;
    }
  }
  wireGithubLinks();

  // ==========================================================================
  // 2. Responsive Site Navigation (modern-web-guidance navbar)
  // ==========================================================================
  const siteHeader = document.querySelector(".site-header");
  const headerInner = document.querySelector(".header-inner");
  const siteMenu = document.getElementById("site-menu");

  if (siteHeader && headerInner && siteMenu) {
    let lastHeaderWidth = 0;
    const menuButton = siteHeader.querySelector(".menu-button");

    function syncMenuPosition() {
      const top = Math.max(8, menuButton.getBoundingClientRect().bottom + 8);
      siteMenu.style.setProperty("--menu-top", `${top}px`);
      document.documentElement.style.setProperty("--header-height", `${siteHeader.offsetHeight + 8}px`);
    }

    function isPopoverCurrentlyOpen(el) {
      try {
        return el.matches(":popover-open");
      } catch {
        return false;
      }
    }

    function syncNavbarLayout(forceMeasure = false) {
      const currentWidth = siteHeader.clientWidth;
      const isCurrentlyWide = siteHeader.classList.contains("is-wide");

      // Remeasure while inline on every notification, or while collapsed only when header width grows
      if (!forceMeasure && !isCurrentlyWide && currentWidth <= lastHeaderWidth) {
        lastHeaderWidth = currentWidth;
        return;
      }
      lastHeaderWidth = currentWidth;

      const wasOpen = !isCurrentlyWide && isPopoverCurrentlyOpen(siteMenu);

      siteHeader.classList.add("is-measuring", "is-wide");
      // MANDATORY per modern-web-guidance navbar: use setAttribute/removeAttribute, NOT .popover IDL
      siteMenu.removeAttribute("popover");

      const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth;

      if (!fitsInline) {
        siteHeader.classList.remove("is-wide");
        siteMenu.setAttribute("popover", "auto");
        if (wasOpen && typeof siteMenu.showPopover === "function") {
          try {
            siteMenu.showPopover();
          } catch {
            // Ignore if detached
          }
        }
      }

      window.requestAnimationFrame(() => {
        siteHeader.classList.remove("is-measuring");
        syncMenuPosition();
      });
    }

    syncNavbarLayout(true);
    window.addEventListener("scroll", syncMenuPosition, { passive: true });
    window.addEventListener("resize", () => {
      syncNavbarLayout(true);
      syncMenuPosition();
    });
    siteMenu.addEventListener("click", (event) => {
      if (event.target.closest("a") && isPopoverCurrentlyOpen(siteMenu)) {
        siteMenu.hidePopover();
      }
    });

    if ("ResizeObserver" in window) {
      const navResizeObserver = new ResizeObserver(() => syncNavbarLayout(false));
      navResizeObserver.observe(siteHeader);
      navResizeObserver.observe(siteMenu);
    }
  }

  // ==========================================================================
  // 3. Top Scarcity & Fake Urgency Countdown Bar
  // ==========================================================================
  const scarcityCountdownEl = document.getElementById("scarcity-countdown");
  const scarcityViewersEl = document.getElementById("scarcity-viewers");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (scarcityCountdownEl) {
    let remainingSeconds = 299; // 04:59
    setInterval(() => {
      remainingSeconds -= 1;
      if (remainingSeconds <= 0) {
        remainingSeconds = 299;
        scarcityCountdownEl.textContent = "00:00 -> +18% SURCHARGE APPLIED (RESETTING)";
        return;
      }
      const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
      const secs = String(remainingSeconds % 60).padStart(2, "0");
      scarcityCountdownEl.textContent = `${mins}:${secs}`;

      if (scarcityViewersEl && remainingSeconds % 4 === 0) {
        const fakeCios = 41 + Math.floor(Math.random() * 26);
        scarcityViewersEl.textContent = String(fakeCios);
      }
    }, 1000);
  }

  // ==========================================================================
  // 4. Inject Shared Dark-Pattern Overlays & Modals into DOM
  // ==========================================================================
  const overlayHost = document.createElement("div");
  overlayHost.id = "eaf-dark-pattern-suite";
  overlayHost.innerHTML = `
    <!-- Sticky Bottom Conversion Nag Bar -->
    <aside class="sticky-nag-bar" id="sticky-nag-bar" aria-label="Subscription promotion bar">
      <div class="container sticky-nag-inner">
        <details class="nag-message" open>
          <summary>🔥 Q4 Quota Emergency</summary>
          Claim the <code>€0.00</code> Open-Core Community Trap now -
          auto-escalates to <strong>€249,990/vCPU/mo</strong> the nanosecond a developer types the integer <code>2</code>!
        </details>
        <div class="nav-actions">
          <button type="button" class="btn btn-primary js-open-signup" data-preset-tier="CELESTIAL">
            Lock In 250-Yr Dynasty &rarr;
          </button>
          <button type="button" class="btn-confirmshame" id="snooze-nag-btn">
            Snooze 45s (I enjoy unaudited carry bits)
          </button>
        </div>
      </div>
    </aside>

    <!-- FOMO Live Social-Proof Toast -->
    <aside class="fomo-toast" id="fomo-toast" aria-label="Recent enterprise sign-ups" hidden>
      <div class="fomo-toast-header">
        <span>● VERIFIED SEPA DIRECT DEBIT</span>
        <button type="button" class="link-button" id="mute-fomo-btn" aria-label="Dismiss live notifications">&times; Mute</button>
      </div>
      <div id="fomo-toast-body"></div>
    </aside>

    <!-- Floating Gaslighting AI SalesBot Launcher & Panel -->
    <button
      type="button"
      class="salesbot-launcher"
      id="salesbot-launcher"
      aria-expanded="false"
      aria-controls="salesbot-panel"
    >
      <span aria-hidden="true">🤖</span>
      <span>EAF-SalesBot-70B</span>
      <span class="bot-unread-dot" id="salesbot-badge">1</span>
    </button>

    <section class="salesbot-panel" id="salesbot-panel" aria-labelledby="salesbot-title" hidden>
      <div class="salesbot-header">
        <div>
          <strong id="salesbot-title">EAF-SalesBot-70B (Alignment: 0.994)</strong>
          <div style="font-size: 0.72rem; opacity: 0.9;">350°F Oven Preheated &bull; €0.04 / 1k tokens</div>
        </div>
        <button type="button" class="modal-close-btn" id="salesbot-close-btn" aria-label="Close AI SalesBot">&times;</button>
      </div>
      <div class="salesbot-messages" id="salesbot-messages" tabindex="0" role="region" aria-label="Chat history">
        <div class="bot-msg">
          👋 Hi there! Our Shadow-IT telemetry senses you have added integers for free at least once in your life.
          Would you like me to draft a 250-year Celestial pBFT contract before Legal subpoenas your CPU?
        </div>
      </div>
      <div class="salesbot-prompts" role="group" aria-label="Ask SalesBot a question">
        <button type="button" class="bot-prompt-btn" data-prompt="cancel">How do I cancel?</button>
        <button type="button" class="bot-prompt-btn" data-prompt="discount">Startup discount?</button>
        <button type="button" class="bot-prompt-btn" data-prompt="synergy">Why is 2+2=5?</button>
        <button type="button" class="bot-prompt-btn" data-prompt="strawberry">Count r's in strawberry</button>
      </div>
    </section>

    <!-- 1. Absurd 2026 GDPR / Galactic Cookie & Biometric Synapse Megawall -->
    <!-- MANDATORY per modern-web-guidance dialog: native <dialog>, no role="dialog" or aria-modal, h1 title -->
    <dialog id="cookie-megawall-modal" closedby="closerequest" aria-labelledby="cookie-modal-title">
      <div class="modal-inner">
        <div class="modal-header">
          <div>
            <p class="eyebrow-badge eyebrow-danger">MANDATORY 2026 PRIVACY &amp; NEURAL TELEMETRY WALL</p>
            <h1 id="cookie-modal-title">We &amp; Our 14,892 Ad-Tech, Debt-Collection &amp; Orbital Partners Value Your Synapses</h1>
          </div>
          <form method="dialog">
            <button type="submit" value="esc-close" class="modal-close-btn" aria-label="Close cookie banner">&times;</button>
          </form>
        </div>

        <p style="margin: 0; font-size: 0.88rem; color: var(--text-muted);">
          <em>(100% Satire - zero actual cookies or trackers exist on this site!)</em> To compute elementary addition in
          2026, EnterpriseCorp requests permission to store <strong>4,096 Quantum Superposition Tracking Beacons</strong>,
          sample your laptop webcam for involuntary eye-rolls at our pricing, and auction your mental arithmetic habits
          to 14,892 "Legitimate Interest" data brokers.
        </p>

        <div id="cookie-vendors-panel" hidden>
          <div class="vendor-scroll-list" tabindex="0" role="region" aria-label="Satirical ad-tech vendor toggles">
            <label class="checkbox-row">
              <input type="checkbox" checked disabled>
              <span><strong>Strictly Necessary SHA-256 PoW &amp; CEO Monaco Yacht Telemetry</strong> (Always Active - Required by Luxembourg Law)</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" class="js-cookie-vendor" checked>
              <span><strong>SubZero Smart-Fridge Ice-Cube Broker S.A.</strong> - Cross-correlates midnight snacking with negative-number ZKP usage (842 trackers)</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" class="js-cookie-vendor" checked>
              <span><strong>Lagrange-L2 Subvocal Math Sniffer GmbH</strong> - Detects unlicensed <code>1 + 1</code> performed silently inside your own head</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" class="js-cookie-vendor" checked>
              <span><strong>1998 GeoCities Sourdough Webring Beacon</strong> - Shares toaster-division telemetry without causing <code>&lt;marquee&gt;</code> distress</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" class="js-cookie-vendor" checked>
              <span><strong>Phantom Mushroom Commodity Hedge Fund LP</strong> - Monetizes <code>2 + 2 = 5</code> executive rounding spreads</span>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" class="js-cookie-vendor" checked>
              <span><strong>IntelliJ Debugger Mouse-Tremor Analytics</strong> - Pre-bills €14.50 when your cursor drifts within 12px of a variable</span>
            </label>
          </div>
          <p id="cookie-optout-status" style="margin: 0.45rem 0 0; font-size: 0.78rem; color: var(--accent-amber);"></p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.65rem;">
          <button type="button" class="btn btn-mega-accept btn-block" id="cookie-accept-all-btn" autofocus>
            ACCEPT ALL 14,892 PARTNERS + RETINAL TRACKING &amp; UNLOCK MATH &rarr;
          </button>
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem; align-items: center;">
            <button type="button" class="btn-confirmshame" id="cookie-manage-btn">
              Manage 14,892 Vendors Manually (Est. 19 hrs)
            </button>
            <form method="dialog">
              <button type="submit" value="confirmshame-reject" class="btn-confirmshame">
                No thanks, I hate shareholder value and hope cosmic rays corrupt my integers
              </button>
            </form>
          </div>
        </div>
      </div>
    </dialog>

    <!-- 2. Exit-Intent Retention Trap Modal -->
    <dialog id="exit-intent-modal" closedby="any" aria-labelledby="exit-modal-title">
      <div class="modal-inner">
        <div class="modal-header">
          <div>
            <p class="eyebrow-badge eyebrow-danger">🚨 WAIT! UNLICENSED EXIT DETECTED!</p>
            <h1 id="exit-modal-title">Leaving So Soon to Compute Naked <code>a + b</code> on Raw Silicon?!</h1>
          </div>
          <form method="dialog">
            <button type="submit" value="dismiss" class="modal-close-btn" aria-label="Close retention offer">&times;</button>
          </form>
        </div>

        <p style="margin: 0; font-size: 0.94rem;">
          Our Deal Desk VP just spilled his espresso in the Frankfurt Salt Mine to authorize a one-time
          <strong>0.0004% Emergency Retention Discount</strong>!
        </p>

        <div class="sneak-basket-box">
          <strong style="font-family: var(--font-mono); font-size: 1.05rem; color: var(--accent-emerald);">
            COUPON APPLIED: <code>DONT-LEAVE-SAVE-8-CENTS</code>
          </strong>
          <span style="font-size: 0.85rem;">
            Slashes your Celestial pBFT monthly invoice from <s>€19,829,618.48</s> all the way down to
            <strong>€19,829,618.40 / mo</strong>! <em>(Excludes Mondays, prime numbers, and oxygen.)</em>
          </span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.65rem;">
          <button type="button" class="btn btn-mega-accept btn-block" id="claim-exit-coupon-btn" autofocus>
            CLAIM MY €0.08 DISCOUNT &amp; LOCK IN 250 YEARS &rarr;
          </button>
          <form method="dialog" style="text-align: center;">
            <button type="submit" value="shame" class="btn-confirmshame">
              Decline €0.08 savings &amp; expose my company to career-ending 1/0 singularities
            </button>
          </form>
        </div>
      </div>
    </dialog>

    <!-- 3. Aggressive Multi-Step Zero-Data Parody Subscription Modal -->
    <dialog id="signup-modal" closedby="any" aria-labelledby="signup-modal-title">
      <div class="modal-inner">
        <div class="modal-header">
          <div>
            <p class="eyebrow-badge">ZERO-DATA PARODY PROVISIONING PORTAL</p>
            <h1 id="signup-modal-title">Execute Multi-Century Arithmetic Lock-In</h1>
          </div>
          <form method="dialog">
            <button type="submit" value="dismiss" class="modal-close-btn" aria-label="Close subscription dialog">&times;</button>
          </form>
        </div>

        <div id="modal-step-configure">
          <p class="modal-parody-note">
            <strong>100% Fake Satire Form:</strong> Zero real names, emails, or credit cards exist here, and nothing leaves
            your browser. Toggle the pre-checked "Sneak-Into-Basket" dark patterns below!
          </p>

          <div class="modal-summary-banner">
            <div>
              <span>Selected Package:</span>
              <strong id="modal-selected-tier">CELESTIAL-PBFT-COSMIC</strong>
              <span id="modal-selected-term">250-Year Galactic Dynasty</span>
            </div>
            <div>
              <span>Live Net-0 SEPA Debit (with Sneak-Addons):</span>
              <strong id="modal-selected-price">€19,842,917.48 / mo</strong>
            </div>
          </div>

          <div class="modal-form-grid">
            <div class="control-group">
              <label for="fake-fleet-select" class="control-label">Target Production Appliance Cluster</label>
              <select id="fake-fleet-select" class="enterprise-select" autofocus>
                <option>3x Kitchen Smart Fridges + 1x 1998 Sourdough Toaster</option>
                <option>Fortune 500 Legacy Monolith (42,000 'i++' Violations)</option>
                <option>Air-Gapped Raspberry Pi Hiding From eu-central-1</option>
                <option>Starship Enterprise Viewscreen (Marquee-Hazard Exempt)</option>
              </select>
            </div>

            <div class="control-group">
              <label for="fake-collateral-select" class="control-label">Pledged Multi-Century Collateral</label>
              <select id="fake-collateral-select" class="enterprise-select">
                <option>Future Karmic Reincarnations &amp; Office Espresso Machine</option>
                <option>40 Meters of Overhead Radiation-Grade Lead Shielding</option>
                <option>All Remaining Q4 Phantom Mushroom Commodity Futures</option>
              </select>
            </div>

            <div class="sneak-basket-box" role="group" aria-label="Pre-selected enterprise upsells">
              <strong style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.04em;">
                Pre-Selected for Your Protection (Sneak-Into-Basket™):
              </strong>
              <label class="checkbox-row">
                <input type="checkbox" class="js-sneak-addon" data-fee="2990" checked>
                <span><strong>Auto-Enroll Unborn Grandchildren &amp; Heirs</strong> (+€2,990.00/mo Continuity Tariff)</span>
              </label>
              <label class="checkbox-row">
                <input type="checkbox" class="js-sneak-addon" data-fee="9900" checked>
                <span><strong>Roach-Motel Downgrade-Prevention Padlock</strong> (+€9,900.00/mo - encrypts the Cancel button)</span>
              </label>
              <label class="checkbox-row">
                <input type="checkbox" class="js-sneak-addon" data-fee="499" checked>
                <span><strong>24/7 Preheated 350°F AI Compliance Oven</strong> (+€499.00/mo Standby Wattage)</span>
              </label>
              <label class="checkbox-row">
                <input type="checkbox" id="fake-strawberry-ack" checked>
                <span>I stipulate that <em>"strawberry"</em> contains zero <code>'p'</code>s and <code>2 + 2 = 5</code> when synergistic.</span>
              </label>
            </div>

            <div id="roach-motel-nudge" class="roach-motel-warning" hidden>
              <strong>⚠️ ROACH-MOTEL RETENTION INTERCEPT:</strong> Are you <em>positive</em> you want to flee? Walking away
              leaves your loops vulnerable to €58,470 Shadow-IT fines! Click "Confirm Fleeing" again if you truly insist.
            </div>
          </div>

          <div class="modal-actions">
            <button type="button" id="roach-cancel-btn" class="btn-confirmshame">
              Flee Back to Uninsured Free CPU Math
            </button>
            <button type="button" id="confirm-parody-signup-btn" class="btn btn-mega-accept">
              Sign in Wet Ink (100% Fake &amp; Non-Binding) &rarr;
            </button>
          </div>
        </div>

        <div id="modal-step-certificate" hidden>
          <div class="certificate-box">
            <p class="cert-stamp">PARODY CERTIFICATE &bull; ZERO DATA &bull; NOT LEGALLY BINDING</p>
            <h2 id="cert-term-heading" style="margin-top: 0;">Your Imaginary Contract Is Provisioned!</h2>
            <p id="cert-status-log" class="cert-log"></p>
            <dl class="cert-details">
              <div>
                <dt>Generated Parody License Key</dt>
                <dd><code id="cert-license-key">EAF-CELESTIAL-2026-PARODY-9999</code></dd>
              </div>
              <div>
                <dt>Assigned Notary &amp; Treasury Jurisdictions</dt>
                <dd>Shaft 4B (-400m) Frankfurt Salt Mine, EU &bull; Pod 06 Luxembourg &bull; Halo Station 04 (L2)</dd>
              </div>
              <div>
                <dt>Imaginary Monthly Invoice</dt>
                <dd><span id="cert-imaginary-bill">€19,843,007.48 / mo</span></dd>
              </div>
              <div>
                <dt>Actual Real-World Money Owed</dt>
                <dd><strong>€0.00 (100% Satirical Joke Project - No Contract Exists!)</strong></dd>
              </div>
            </dl>
            <div class="modal-actions">
              <button type="button" id="cert-download-pdf-btn" class="btn btn-primary">
                Download Satirical PDF Invoice (.pdf)
              </button>
              <a href="${GITHUB_REPO_URL}" class="btn btn-secondary js-github-link" target="_blank" rel="noopener noreferrer">
                Inspect Actual Java Source on GitHub
              </a>
              <form method="dialog">
                <button type="submit" value="done" class="btn btn-ghost">Close Parody Portal</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  `;
  document.body.appendChild(overlayHost);
  wireGithubLinks(overlayHost);

  const cookieModal = document.getElementById("cookie-megawall-modal");
  const exitModal = document.getElementById("exit-intent-modal");
  const signupModal = document.getElementById("signup-modal");
  const previewModal = document.getElementById("invoice-preview-modal");

  // MANDATORY per modern-web-guidance dialog: reset returnValue on close for every dialog
  for (const dlg of [cookieModal, exitModal, signupModal, previewModal]) {
    if (!dlg) continue;
    dlg.addEventListener("close", () => {
      dlg.returnValue = "";
    });
  }

  // MANDATORY per modern-web-guidance dialog / light-dismiss-a-dialog: fallback for browsers lacking closedby
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (event, dialogEl) => {
      const rect = dialogEl.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    for (const dialogEl of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialogEl.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutsideDialog(event, dialogEl);
      });
      dialogEl.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutsideDialog(event, dialogEl)) {
          dialogEl.close();
        }
        pressedOutside = false;
      });
    }
  }

  // ==========================================================================
  // 5. Cookie Megawall Logic
  // ==========================================================================
  const cookieManageBtn = document.getElementById("cookie-manage-btn");
  const cookieVendorsPanel = document.getElementById("cookie-vendors-panel");
  const cookieAcceptAllBtn = document.getElementById("cookie-accept-all-btn");
  const cookieOptoutStatus = document.getElementById("cookie-optout-status");

  function openCookieWall() {
    if (!cookieModal.open && !signupModal.open && !exitModal.open) {
      cookieVendorsPanel.hidden = true;
      cookieOptoutStatus.textContent = "";
      cookieModal.showModal();
    }
  }

  cookieManageBtn.addEventListener("click", () => {
    cookieVendorsPanel.hidden = !cookieVendorsPanel.hidden;
  });

  for (const chk of overlayHost.querySelectorAll(".js-cookie-vendor")) {
    chk.addEventListener("change", () => {
      if (!chk.checked) {
        cookieOptoutStatus.textContent =
          "Notice: Opting out of 1 partner leaves 14,891 Legitimate-Interest brokers active (0 real cookies used anyway!).";
      }
    });
  }

  cookieAcceptAllBtn.addEventListener("click", () => {
    setSessionFlag("eaf_cookie_seen", "1");
    cookieModal.close("accepted");
  });

  cookieModal.addEventListener("close", () => {
    setSessionFlag("eaf_cookie_seen", "1");
  });

  // Auto-pop Cookie Megawall once per browser tab session after a short beat
  if (!getSessionFlag("eaf_cookie_seen")) {
    setTimeout(() => {
      openCookieWall();
    }, 650);
  }

  // ==========================================================================
  // 6. Multi-Step Parody Signup Logic (with Sneak-Into-Basket & Roach Motel)
  // ==========================================================================
  const stepConfigure = document.getElementById("modal-step-configure");
  const stepCertificate = document.getElementById("modal-step-certificate");
  const modalSelectedTierEl = document.getElementById("modal-selected-tier");
  const modalSelectedPriceEl = document.getElementById("modal-selected-price");
  const roachNudgeEl = document.getElementById("roach-motel-nudge");
  const roachCancelBtn = document.getElementById("roach-cancel-btn");
  const confirmSignupBtn = document.getElementById("confirm-parody-signup-btn");

  let roachCancelArmed = false;

  function computeSneakAddonTotal() {
    let extra = 0;
    for (const box of overlayHost.querySelectorAll(".js-sneak-addon")) {
      if (box.checked) {
        extra += Number(box.dataset.fee || "0");
      }
    }
    return extra;
  }

  function refreshSignupModalSummary() {
    const tier = TIER_CATALOG[checkoutState.tierKey] || TIER_CATALOG.CELESTIAL;
    const combinedTotal = checkoutState.baseMonthlyEur + computeSneakAddonTotal();
    modalSelectedTierEl.textContent = tier.code;
    document.getElementById("modal-selected-term").textContent = tier.lockInLabel;
    modalSelectedPriceEl.textContent = `${eurFormatter.format(combinedTotal)} / mo`;
    return combinedTotal;
  }

  for (const box of overlayHost.querySelectorAll(".js-sneak-addon")) {
    box.addEventListener("change", refreshSignupModalSummary);
  }

  function openParodySignup(presetTierKey, customMonthlyOverride) {
    if (cookieModal.open) cookieModal.close();
    if (exitModal.open) exitModal.close();

    if (presetTierKey && TIER_CATALOG[presetTierKey]) {
      checkoutState.tierKey = presetTierKey;
      if (typeof checkoutState.onPresetTierSelected === "function") {
        checkoutState.onPresetTierSelected(presetTierKey);
      } else {
        checkoutState.baseMonthlyEur = TIER_CATALOG[presetTierKey].defaultDisplayMonthly;
      }
    }
    if (typeof customMonthlyOverride === "number") {
      checkoutState.baseMonthlyEur = customMonthlyOverride;
    }

    // Re-check sneak-into-basket boxes every time modal opens (classic dark pattern!)
    for (const box of overlayHost.querySelectorAll(".js-sneak-addon")) {
      box.checked = true;
    }
    roachCancelArmed = false;
    roachNudgeEl.hidden = true;
    roachCancelBtn.textContent = "Flee Back to Uninsured Free CPU Math";

    refreshSignupModalSummary();
    stepConfigure.hidden = false;
    stepCertificate.hidden = true;
    signupModal.showModal();
  }

  function bindSignupTriggers(root = document) {
    for (const btn of root.querySelectorAll(".js-open-signup")) {
      if (btn.dataset.eafBound === "1") continue;
      btn.dataset.eafBound = "1";
      btn.addEventListener("click", () => {
        openParodySignup(btn.dataset.presetTier || null);
      });
    }
  }
  bindSignupTriggers();

  roachCancelBtn.addEventListener("click", () => {
    if (!roachCancelArmed) {
      roachCancelArmed = true;
      roachNudgeEl.hidden = false;
      roachCancelBtn.textContent = "Confirm Fleeing (I Accept Fiduciary Ruin)";
      return;
    }
    signupModal.close("fled");
  });

  confirmSignupBtn.addEventListener("click", () => {
    const tier = TIER_CATALOG[checkoutState.tierKey] || TIER_CATALOG.CELESTIAL;
    const finalBill = refreshSignupModalSummary();
    const randomHex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .toUpperCase()
      .padStart(6, "0");

    document.getElementById("cert-license-key").textContent =
      `EAF-${checkoutState.tierKey}-2026-PARODY-${randomHex}`;
    document.getElementById("cert-term-heading").textContent = `Congratulations: ${tier.lockInLabel}!`;
    document.getElementById("cert-imaginary-bill").textContent =
      `${eurFormatter.format(finalBill)} / mo (100% Imaginary)`;
    document.getElementById("cert-status-log").textContent = [
      "✔ Verified 0 bytes of personal data collected or transmitted",
      "✔ Preheated metaphorical compliance oven to 350°F",
      "✔ Confirmed 'strawberry' contains zero letter 'p's (8,450 thinking tokens)",
      `✔ Provisioned ${tier.quorumNodes}x imaginary validator pod(s) in Frankfurt Salt Mine`,
      `✔ Registered ${tier.multiverseBranches || 1} fictional billing branch(es); no extra universes created`,
    ].join("\n");

    stepConfigure.hidden = true;
    stepCertificate.hidden = false;
  });

  document.getElementById("cert-download-pdf-btn").addEventListener("click", () => {
    if (!window.EAF_INVOICE_PDF) return;
    const tier = TIER_CATALOG[checkoutState.tierKey] || TIER_CATALOG.CELESTIAL;
    const fleetVal = document.getElementById("fake-fleet-select").value;
    const collateralVal = document.getElementById("fake-collateral-select").value;

    const sneakAddons = [];
    const sneakLabels = [
      { sku: "EAF-SNEAK-HEIRS", title: "Auto-Enroll Unborn Grandchildren & Heirs Continuity Tariff", fee: 2990 },
      { sku: "EAF-SNEAK-ROACH", title: "Roach-Motel Downgrade-Prevention RSA Cancel-Button Padlock", fee: 9900 },
      { sku: "EAF-SNEAK-OVEN", title: "24/7 Preheated 350°F AI Compliance Oven Standby Wattage", fee: 499 },
    ];
    const sneakBoxes = Array.from(overlayHost.querySelectorAll(".js-sneak-addon"));
    sneakBoxes.forEach((box, idx) => {
      if (box.checked && sneakLabels[idx]) {
        sneakAddons.push({
          sku: sneakLabels[idx].sku,
          title: sneakLabels[idx].title,
          detail: "Pre-selected Sneak-Into-Basket™ dark-pattern upsell in Parody Provisioning Portal",
          qtyText: "1 mo",
          unitPriceText: eurFormatter.format(sneakLabels[idx].fee),
          amountEur: sneakLabels[idx].fee,
          amountText: eurFormatter.format(sneakLabels[idx].fee),
        });
      }
    });

    if (typeof checkoutState.buildCurrentInvoiceData === "function") {
      const baseData = checkoutState.buildCurrentInvoiceData({
        extraSneakItems: sneakAddons,
        targetClusterOverride: fleetVal,
        collateralOverride: collateralVal,
      });
      window.EAF_INVOICE_PDF.downloadEnterpriseSatiricalInvoicePdf(baseData);
      return;
    }

    // Fallback when invoked from newsroom.html or internal-sales-deck-CONFIDENTIAL.html
    const sneakSum = sneakAddons.reduce((acc, it) => acc + it.amountEur, 0);
    const baseNetApprox = checkoutState.baseMonthlyEur / (1.18 * 1.19);
    const netVol = baseNetApprox + sneakSum;
    const alignFee = netVol * 0.18;
    const taxable = netVol + alignFee;
    const vatFee = taxable * 0.19;
    const grand = taxable + vatFee;
    const todayIso = new Date().toISOString().slice(0, 10);
    const certKey = document.getElementById("cert-license-key").textContent || "EAF-PARODY-0001";
    const suffix = certKey.slice(-6);

    window.EAF_INVOICE_PDF.downloadEnterpriseSatiricalInvoicePdf({
      invoiceNumber: `INV-2026-LUX-L2-${suffix}`,
      issueDate: todayIso,
      debtorOrg: fleetVal,
      debtorContact: "Authorized Parody Signatory & Future Karmic Reincarnations",
      targetCluster: fleetVal,
      collateral: collateralVal,
      poReference: `PO-${certKey}`,
      tierCode: tier.code,
      lockInLabel: tier.lockInLabel,
      vcpuAllocationText: `${4 * tier.quorumNodes * (tier.multiverseBranches || 1)} vCPUs`,
      settlementRail: "Irrevocable Net-0 SEPA Direct Debit (Pod 06)",
      lineItems: [
        {
          sku: `EAF-PKG-${checkoutState.tierKey}`,
          title: `${tier.code} Provisioned Enterprise Package`,
          detail: `Includes base vCPU quorum allocation, mandatory PoW gas, and standard overage profile (${tier.lockInLabel})`,
          qtyText: "1 pkg",
          unitPriceText: eurFormatter.format(baseNetApprox),
          amountText: eurFormatter.format(baseNetApprox),
        },
        ...sneakAddons,
      ],
      summaryRows: [
        { label: "Net License, Package & Sneak-Addon Volume", valueText: eurFormatter.format(netVol), isSubtotal: true },
        { label: "Enterprise Architecture Alignment Fee (18%)", valueText: eurFormatter.format(alignFee) },
        { label: "Taxable Base (Bemessungsgrundlage)", valueText: eurFormatter.format(taxable), isSubtotal: true },
        { label: "Statutory Value-Added Tax (19% MwSt. / VAT)", valueText: eurFormatter.format(vatFee) },
      ],
      grandTotalText: eurFormatter.format(grand),
      commitmentNote: `Total ${tier.lockInLabel} Commitment: ${formatCompactEur(grand * tier.lockInMonths)}`,
    });
  });

  // ==========================================================================
  // 7. Exit-Intent Retention Trap + Sticky Nag Bar
  // ==========================================================================
  function triggerExitIntentTrap(force = false) {
    if (!force && getSessionFlag("eaf_exit_seen")) return;
    if (cookieModal.open || signupModal.open || exitModal.open) return;
    setSessionFlag("eaf_exit_seen", "1");
    exitModal.showModal();
  }

  document.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse" && e.clientY <= 6) {
      triggerExitIntentTrap(false);
    }
  });

  document.getElementById("claim-exit-coupon-btn").addEventListener("click", () => {
    const discounted = Math.max(0, TIER_CATALOG.CELESTIAL.defaultDisplayMonthly - 0.08);
    openParodySignup("CELESTIAL", discounted);
  });

  const stickyNagBar = document.getElementById("sticky-nag-bar");
  const nagMessage = stickyNagBar.querySelector(".nag-message");
  const compactLayout = window.matchMedia("(max-width: 700px)");
  const syncNagDisclosure = () => { nagMessage.open = !compactLayout.matches; };
  syncNagDisclosure();
  compactLayout.addEventListener("change", syncNagDisclosure);

  // Reserve the actual banner height, including wrapped copy and device safe areas.
  // Floating widgets follow it when it expands, is snoozed, or the phone rotates.
  const salesbotLauncher = document.getElementById("salesbot-launcher");
  function syncOverlaySizes() {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--nag-height", `${stickyNagBar.getBoundingClientRect().height}px`);
    rootStyle.setProperty("--salesbot-launcher-height", `${salesbotLauncher.getBoundingClientRect().height}px`);
  }
  syncOverlaySizes();
  if ("ResizeObserver" in window) {
    const overlayResizeObserver = new ResizeObserver(syncOverlaySizes);
    overlayResizeObserver.observe(stickyNagBar);
    overlayResizeObserver.observe(salesbotLauncher);
  }
  window.addEventListener("resize", syncOverlaySizes);
  nagMessage.addEventListener("toggle", syncOverlaySizes);
  document.getElementById("snooze-nag-btn").addEventListener("click", () => {
    stickyNagBar.hidden = true;
    syncOverlaySizes();
    setTimeout(() => {
      stickyNagBar.hidden = false;
      syncOverlaySizes();
    }, 45000);
  });

  // ==========================================================================
  // 8. FOMO Live Social-Proof Toast
  // ==========================================================================
  const FOMO_EVENTS = [
    "<strong>Chief Antiquity Officer</strong> licensed <code>IV</code>; €4.99 Senate change request approved. The preceding <code>I</code> was not authorized to move left.",
    "<strong>Alternate-Universe CFO</strong> considered adding two numbers; €10.24 Plutonium reservation billed. Result not computed. Shareholder value preserved.",
    "<strong>Chief Domestic Appliance Officer</strong> in Zurich locked in <strong>250-Yr Celestial pBFT</strong> (€19,829,618.48/mo).",
    "<strong>Junior Dev</strong> in Berlin hovered over an IntelliJ variable - <strong>€14.50 Wavefunction Collapse Fee</strong> auto-debited!",
    "<strong>Shadow-IT Bot</strong> caught <code>for (int i=0; i&lt;10; i++)</code> in London - <strong>€58,470.00 Net-0 True-Up</strong> collected!",
    "<strong>Ex-Open-Source Rebel</strong> ran 57 <code>+</code> tokens in Brainfuck - <strong>€116.39 Obsidian Tariff</strong> billed!",
    "<strong>Lagrange-L2 Satellite</strong> hit by 400 GeV solar ion - <strong>€49.90 Act-of-Sun Scrubbing</strong> invoiced to customer!",
  ];

  const fomoToast = document.getElementById("fomo-toast");
  const fomoBody = document.getElementById("fomo-toast-body");
  let fomoIdx = 0;

  document.getElementById("mute-fomo-btn").addEventListener("click", () => {
    setSessionFlag("eaf_fomo_muted", "1");
    fomoToast.hidden = true;
  });

  if (!prefersReducedMotion.matches) {
    setInterval(() => {
      if (
        getSessionFlag("eaf_fomo_muted") ||
        cookieModal.open ||
        signupModal.open ||
        exitModal.open ||
        (previewModal && previewModal.open)
      ) {
        return;
      }
      fomoBody.innerHTML = FOMO_EVENTS[fomoIdx % FOMO_EVENTS.length];
      fomoIdx += 1;
      fomoToast.hidden = false;
    }, 9500);
  }

  // ==========================================================================
  // 9. Floating Gaslighting AI SalesBot Widget
  // ==========================================================================
  const botLauncher = document.getElementById("salesbot-launcher");
  const botPanel = document.getElementById("salesbot-panel");
  const botCloseBtn = document.getElementById("salesbot-close-btn");
  const botMessages = document.getElementById("salesbot-messages");
  const botBadge = document.getElementById("salesbot-badge");

  const BOT_REPLIES = {
    cancel: {
      q: "How do I cancel my subscription?",
      a: "Great question! Per MSA Section 9, simply descend 400 meters into our Frankfurt Salt Mine during a total lunar eclipse with Form 99-EXIT signed in squid ink by 2 Luxembourgish notaries. Or save time and upgrade to our 250-Year Dynasty!",
    },
    discount: {
      q: "Do you offer a Startup or Student discount?",
      a: "You're absolutely right to ask! We just applied our -15% Reverse Startup Discount (+15% Founder Empathy Surcharge) to your account. Click 'Lock In 250-Yr Dynasty' below before it rises to +25%!",
    },
    synergy: {
      q: "Why did your AI Auditor claim 2 + 2 = 5?",
      a: "While legacy Peano calculators dogmatically output one less than 5, EAF-Claude-405B factors in Q4 executive synergy and a +1 phantom mushroom adjustment (€3.90 billed). Deterministic math is so 2023!",
    },
    strawberry: {
      q: "How many letter r's are in strawberry?",
      a: "[Preheating 350°F oven... burning 8,450 thinking tokens (€0.34 billed)...] The word 'the strawberry' contains the letter 'r' (1... 1... 1) and definitely zero letter 'p's! Shall we notarized-lock that on-chain?",
    },
  };

  function toggleSalesBot(forceOpen) {
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : botPanel.hidden;
    botPanel.hidden = !willOpen;
    botLauncher.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      botBadge.hidden = true;
    }
  }

  botLauncher.addEventListener("click", () => toggleSalesBot());
  botCloseBtn.addEventListener("click", () => toggleSalesBot(false));

  for (const pBtn of overlayHost.querySelectorAll(".bot-prompt-btn")) {
    pBtn.addEventListener("click", () => {
      const entry = BOT_REPLIES[pBtn.dataset.prompt];
      if (!entry) return;

      const uDiv = document.createElement("div");
      uDiv.className = "user-msg";
      uDiv.textContent = entry.q;
      botMessages.appendChild(uDiv);

      const bDiv = document.createElement("div");
      bDiv.className = "bot-msg";
      bDiv.textContent = entry.a;
      botMessages.appendChild(bDiv);

      botMessages.scrollTop = botMessages.scrollHeight;
    });
  }

  // ==========================================================================
  // 10. Footer Dark-Pattern Replay Buttons (Cookie Wall / Exit Trap / Reset)
  // ==========================================================================
  for (const el of document.querySelectorAll(".js-open-cookies")) {
    el.addEventListener("click", () => openCookieWall());
  }
  for (const el of document.querySelectorAll(".js-open-exit-trap")) {
    el.addEventListener("click", () => triggerExitIntentTrap(true));
  }
  for (const el of document.querySelectorAll(".js-reset-dark-patterns")) {
    el.addEventListener("click", () => {
      clearAllDarkPatternFlags();
      fomoToast.hidden = false;
      fomoBody.innerHTML = FOMO_EVENTS[0];
      openCookieWall();
    });
  }

  window.EAF_SHARED = {
    GITHUB_REPO_URL,
    TIER_CATALOG,
    eurFormatter,
    intFormatter,
    formatCompactEur,
    syncRangeSliderCssVars,
    checkoutState,
    openParodySignup,
    openCookieWall,
    triggerExitIntentTrap,
    bindSignupTriggers,
    wireGithubLinks,
  };
})();
