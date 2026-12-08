/**
 * EnterpriseCorp (enterprisecorp.org) - Satirical System Status & Chaos Endpoint Simulator
 * 100% client-side comedy/satire; zero network calls, zero tracking.
 */

(function initEnterpriseStatusPage() {
  const COMPONENTS = [
    {
      id: "billing-sepa",
      name: "Invoice Generation & Net-0 SEPA Direct Debit Service",
      zone: "Shaft 4B (-400m) + Pod 06 Luxembourg + Monaco Yacht Failover",
      uptimeText: "100.00000%",
      badgeText: "100% Operational",
      badgeClass: "pill-up",
      note: "Priority-0 revenue path. Isolated from math outages so billing continues even if arithmetic catches fire.",
      pattern: () => "up",
    },
    {
      id: "add-gateway",
      name: "Enterprise Addition (+) & SHA-256 Carry-Bit PoW Gateway",
      zone: "eu-central-saltmine-1 :: 23/23 GoF Pattern Pipeline",
      uptimeText: "99.98412%",
      badgeText: "Operational",
      badgeClass: "pill-up",
      note: "Includes one 140ms SEV-0 incident (Nov 29) where three '1 + 1' calls tragically completed for €0.00.",
      pattern: (dayIdx) => (dayIdx === 81 ? "down" : "up"),
    },
    {
      id: "sub-zkp",
      name: "Enterprise Subtraction (-) & Schnorr ZKP Sub-Zero Verifier",
      zone: "eu-central-saltmine-1 :: Diamond Sub-Zero HSM",
      uptimeText: "99.91040%",
      badgeText: "Operational",
      badgeClass: "pill-up",
      note: "Brief 03:14 AM queueing when smart-fridge ice makers enter negative ice-cube debt without midnight capacity.",
      pattern: (dayIdx) => (dayIdx === 34 || dayIdx === 67 ? "degraded" : "up"),
    },
    {
      id: "div-zero",
      name: "Division-by-Zero (1 / 0) Quantum Hilbert Superposition Gateway",
      zone: "15 mK Dilution Refrigerator :: 4,294,967,296 Coherent States",
      uptimeText: "97.42000%",
      badgeText: "Decoherence Spikes",
      badgeClass: "pill-warn",
      note: "Collapses whenever an unsupervised developer hovers over IntelliJ IDEA's Variables pane (€14.50/hover).",
      pattern: (dayIdx) => (dayIdx % 17 === 5 ? "down" : dayIdx % 11 === 3 ? "degraded" : "up"),
    },
    {
      id: "gdpr-consent",
      name: "GDPR Operand Consent & Pre-Existence Broker (Art. 6 / Art. 17)",
      zone: "PreExistenceConsentResolutionAbstractFactory :: Brussels Relay",
      uptimeText: "96.85000%",
      badgeText: "Awaiting Integer '5'",
      badgeClass: "pill-warn",
      note: "Latency spikes whenever the not-yet-existing result integer '5' reviews privacy notices before '2 + 3' executes.",
      pattern: (dayIdx) => (dayIdx % 13 === 4 ? "degraded" : "up"),
    },
    {
      id: "ieee-754",
      name: "IEEE-754 Floating-Point & NaN Ambiguity Negotiation Cluster",
      zone: "Mantissa Subscription Metering (€4,990 / decimal place / mo)",
      uptimeText: "94.00000000000001%",
      badgeText: "Precision Drift",
      badgeClass: "pill-warn",
      note: "0.1 + 0.2 currently resolving to 0.30000000000000004 for accounts lacking €5,990/mo Precision Loss Insurance.",
      pattern: (dayIdx) => (dayIdx % 9 === 2 ? "degraded" : dayIdx === 55 ? "down" : "up"),
    },
    {
      id: "fvaas-prover",
      name: "Formal Verification as a Service (Z3 / Dafny 'ensures result == result')",
      zone: "Per-Inference Hoare Triple Prover (€0.49 / quantifier)",
      uptimeText: "91.20000%",
      badgeText: "Strategic Timeouts",
      badgeClass: "pill-warn",
      note: "8.8% of proofs intentionally hit the 30s cutoff to trigger the €99.90 SMT Solver Timeout Surcharge.",
      pattern: (dayIdx) => (dayIdx % 8 === 1 ? "degraded" : dayIdx % 29 === 7 ? "down" : "up"),
    },
    {
      id: "luxembourg-pod",
      name: "NODE-06-LUXEMBOURG-TAX-POD Offshore Consensus Validator",
      zone: "Pod 06, Boulevard Royal, Grand Duchy of Luxembourg",
      uptimeText: "74.12000%",
      badgeText: "Offshore Embezzlement (Under Investigation)",
      badgeClass: "pill-warn",
      note: "Repeatedly caught skimming +1337 from multiplication quorums. EnterpriseCorp retains 100% of €250k slashed stake.",
      pattern: (dayIdx) =>
        dayIdx % 4 === 1 ? "degraded" : dayIdx % 15 === 8 ? "down" : "up",
    },
    {
      id: "lagrange-l2",
      name: "NODE-04-LAGRANGE-L2-ORBITAL Deep-Space Validator Satellite",
      zone: "Halo Station 04, Sun–Earth Lagrange Point L2 (0.0m Lead Shielding)",
      uptimeText: "61.38000%",
      badgeText: "Frequent Solar-Storm Outages",
      badgeClass: "pill-orange",
      note: "Unshielded DRAM struck by 400 GeV Iron-56 solar ions. Outvoted 6/7; customers billed €49.90 Act-of-Sun per bit flip!",
      pattern: (dayIdx) =>
        dayIdx % 3 === 0 ? "down" : dayIdx % 5 === 2 ? "degraded" : "up",
    },
    {
      id: "cancel-api",
      name: "Self-Service Subscription Cancellation API (POST /api/v1/cancel)",
      zone: "4096-Bit RSA Roach-Motel Padlock :: Svalbard Unplugged Fax Gateway",
      uptimeText: "0.00000%",
      badgeText: "0% Uptime — Permanently Offline",
      badgeClass: "pill-down",
      note: "Never online since 1970. Offboarding requires Feb 29 lunar-eclipse thermal fax + in-person Shaft 4B descent.",
      pattern: () => "down",
    },
  ];

  const listEl = document.getElementById("status-components-list");
  if (!listEl) return;

  let l2StrikeCount = 1412;
  let l2Revenue = 70458.8;
  let luxProbeCount = 38;

  function renderComponents() {
    listEl.textContent = "";
    for (const comp of COMPONENTS) {
      const row = document.createElement("article");
      row.className = "status-comp-row";
      row.dataset.compId = comp.id;

      const top = document.createElement("div");
      top.className = "status-comp-top";

      const titleBox = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = comp.name;
      const zoneSmall = document.createElement("small");
      zoneSmall.className = "status-comp-zone";
      zoneSmall.textContent = comp.zone;
      titleBox.append(h3, zoneSmall);

      const metricsBox = document.createElement("div");
      metricsBox.className = "status-comp-metrics";
      const uptimeSpan = document.createElement("span");
      uptimeSpan.className = "status-uptime-num";
      uptimeSpan.textContent = `${comp.uptimeText} uptime`;
      const badge = document.createElement("span");
      badge.className = `status-pill ${comp.badgeClass}`;
      badge.textContent = comp.badgeText;
      metricsBox.append(uptimeSpan, badge);

      top.append(titleBox, metricsBox);

      const barsWrap = document.createElement("div");
      barsWrap.className = "uptime-bars";
      barsWrap.setAttribute("aria-hidden", "true");
      for (let day = 0; day < 90; day += 1) {
        const bar = document.createElement("span");
        const state = comp.pattern(day);
        bar.className = `uptime-bar is-${state}`;
        barsWrap.appendChild(bar);
      }

      const foot = document.createElement("div");
      foot.className = "status-comp-foot";
      const ago = document.createElement("span");
      ago.textContent = "90 days ago";
      const note = document.createElement("span");
      note.className = "status-comp-note";
      note.textContent = comp.note;
      const today = document.createElement("span");
      today.textContent = "Today";
      foot.append(ago, note, today);

      row.append(top, barsWrap, foot);
      listEl.appendChild(row);
    }
  }

  renderComponents();

  // ==========================================================================
  // Interactive Diagnostic & Endpoint Simulator Console
  // ==========================================================================
  const outputEl = document.getElementById("status-probe-output");

  function writeProbeLog(lines) {
    outputEl.textContent = lines.join("\n");
    outputEl.parentElement.scrollTop = outputEl.parentElement.scrollHeight;
  }

  writeProbeLog([
    "$ eaf-sre-cli --watch-cluster --prioritize-ebitda",
    "[MASTER-BANNER] Hardcoded CSS #10B981 ('ALL BILLING SYSTEMS OPERATIONAL') verified intact.",
    "[SEPA-DEBIT] Pod 06 Direct Debit pipeline latency: 0.14 ms (100.00000% 90-day SLA).",
    "[LAGRANGE-L2] Warning: 0.0m lead shielding active. Ready to monetize incoming solar protons.",
    "[CANCEL-API] POST /api/v1/cancel listener socket deliberately unbound (0.00000% uptime).",
    "Click any diagnostic probe above to test an EnterpriseCorp subsystem...",
  ]);

  document.getElementById("btn-probe-cancel").addEventListener("click", () => {
    writeProbeLog([
      "$ curl -i -X POST https://api.enterprisecorp.org/api/v1/cancel -H 'Authorization: Bearer EAF-CELESTIAL'",
      "HTTP/1.1 402 Payment Required",
      "X-EnterpriseCorp-Roach-Motel: RSA-4096-PADLOCK-ENGAGED",
      "Retry-After: 7884000000 (250 Years / Next Lunar Eclipse Window: Feb 29)",
      "",
      "{",
      '  "error": "ERR_SELF_SERVICE_CANCELLATION_PERMANENTLY_OFFLINE",',
      '  "uptimeSince1970": "0.00000%",',
      '  "message": "Online cancellation is disabled for your emotional and fiduciary protection.",',
      '  "requiredAction": "Fax Form EAF-EXIT-99Z at 2400 baud to +47-000-DEV-NULL during a total lunar eclipse at L2.",',
      '  "autoBilledFee": "€9,900.00 Mandatory Customer Success Retention Workshop debited (Net-0 Days)"',
      "}",
      "[SATIRE NOTE] 100% fictional comedy response — zero actual requests or fees exist!",
    ]);
  });

  document.getElementById("btn-probe-solar").addEventListener("click", () => {
    l2StrikeCount += 1;
    l2Revenue += 49.9;
    const newUptime = Math.max(42.0, 61.38 - (l2StrikeCount - 1412) * 0.19).toFixed(2);
    document.getElementById("kpi-l2-uptime").textContent = `${newUptime}%`;
    document.getElementById("kpi-l2-revenue").textContent =
      `▲ ${l2StrikeCount.toLocaleString("en-US")} bit flips (€${l2Revenue.toLocaleString("en-IE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} billed to customers)`;

    const l2Row = listEl.querySelector('[data-comp-id="lagrange-l2"]');
    if (l2Row) {
      const bars = l2Row.querySelectorAll(".uptime-bar");
      const lastBar = bars[bars.length - 1];
      if (lastBar) lastBar.className = "uptime-bar is-down";
      const upNum = l2Row.querySelector(".status-uptime-num");
      if (upNum) upNum.textContent = `${newUptime}000% uptime`;
    }

    writeProbeLog([
      "$ eaf-chaos-injector --target NODE-04-LAGRANGE-L2-ORBITAL --particle Fe56-400GeV",
      "[COSMIC-RAY ALERT] 400 GeV Iron-56 ion penetrated Halo Station 04 (0.0m lead shielding)!",
      "[DRAM-CORRUPTION] Bit #15 flipped in consensus register (voted 32801 instead of 33).",
      "[PBFT-QUORUM] Subterranean & Mariana Trench nodes outvoted L2 satellite (6/7 honest supermajority).",
      "[PUBLIC-STATUS] Master status banner remains 🟢 ALL BILLING SYSTEMS OPERATIONAL (#10B981).",
      `[FINOPS-LEDGER] Billed customer €49.90 Act-of-Sun ECC Scrubbing Fee ( Cumulative L2 Harvest: €${l2Revenue.toFixed(2)} ).`,
    ]);
  });

  document.getElementById("btn-probe-luxembourg").addEventListener("click", () => {
    luxProbeCount += 1;
    document.getElementById("kpi-lux-status").textContent =
      `${luxProbeCount} '+1337' skimming probes under investigation`;

    writeProbeLog([
      "$ eaf-byzantine-tribunal --inspect NODE-06-LUXEMBOURG-TAX-POD",
      "[BYZANTINE-AUDIT] Intercepted signed Pre-Prepare packet from Pod 06, Boulevard Royal, Luxembourg.",
      "[DISCREPANCY] Honest 6/7 quorum computed (7 * 6 = 42); Pod 06 voted 1379 (+1337 offshore skim!).",
      "[TRIBUNAL-RULING] Incident #" + luxProbeCount + " placed 'Under Internal Investigation' (Est. completion: FY 2276).",
      "[COLLATERAL-SLASH] €250,000.00 validator stake slashed -> 100% retained by EnterpriseCorp Treasury.",
      "[CUSTOMER-SURCHARGE] €29.00 Administrative Tribunal Paperwork Fee billed to customer (Net 0 Days).",
    ]);
  });

  document.getElementById("btn-probe-billing").addEventListener("click", () => {
    writeProbeLog([
      "$ eaf-finops-healthcheck --verify-sepa-pipeline --priority 0",
      "[HEALTHCHECK] Shaft 4B Primary Ledger (-400m Frankfurt Salt Mine) .......... 100.00000% UP (0.08 ms)",
      "[HEALTHCHECK] Pod 06 Offshore Settlement Relay (Boulevard Royal, Lux) ...... 100.00000% UP (0.12 ms)",
      "[HEALTHCHECK] Monaco Marina Yacht Starlink Failover Transponder ............ 100.00000% UP (0.19 ms)",
      "[CIRCUIT-BREAKER] Post-Mortem INC-2026-9941 Fail-Billable Lock ............. ARMED (0 free '1+1' ops possible)",
      "[VERDICT] 🟢 ALL BILLING SYSTEMS OPERATIONAL. Your arithmetic may fail, but your invoice will arrive.",
    ]);
  });
})();
