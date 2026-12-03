/**
 * EnterpriseCorp (enterprisecorp.org) - Landing Page Audit Terminal, Expanded FinOps Studio & Satirical PDF Exporter
 * Works alongside invoice-pdf.js & shared.js (100% client-side comedy/satire; zero data collected).
 */

(function initLandingPage() {
  const shared = window.EAF_SHARED;
  if (!shared) return;

  const {
    TIER_CATALOG,
    eurFormatter,
    intFormatter,
    formatCompactEur,
    syncRangeSliderCssVars,
    checkoutState,
  } = shared;

  const TERMINAL_DEMOS = {
    roman: {
      bill: "Notation toll: €9.40 + subscription",
      lines: [
        '$ java -cp target/classes com.enterprisecorp.eaf.EnterpriseArithmeticFrameworkApplication --tier TITANIUM --strict-math --roman "(XIV + VI) * II"',
        '[M&A CLOSING] Acquired I, V, X, L, C, D, M. The Roman Empire finally has recurring revenue.',
        '[LICENSE-VAULT] Roman IP Annex: €1,999/mo. Historical public domain rejected by Procurement.',
        '[SENATE] XIV contains IV: €4.99 Subtractive Notation Change Request approved.',
        '[GLYPH ROYALTY] 7 input glyphs + 2 output glyphs = €4.41. Spaces remain temporarily unmonetized.',
        '[AST] (14 + 6) * 2 traverses the existing licensed arithmetic, audit and billing pipeline.',
        '[ROMAN ENTERPRISE RESULT]: XL (40). Operators, gas, alignment and VAT billed separately.',
        '[UPSELL] X - X needs N on export. Nulla-as-a-Service: €499/mo + €0.99 per N.',
        '[SENATE DISCLAIMER] IIII and IC failed architecture review. Negatives use -IV; overbars remain in procurement.',
      ],
    },
    plutonium: {
      bill: "Thought reservation: €10.24 + subscription",
      lines: [
        '$ java -cp target/classes com.enterprisecorp.eaf.EnterpriseArithmeticFrameworkApplication --consider "Maybe I should add I and I"',
        '[LICENSE-VAULT] PLUTONIUM MULTIVERSE: €1,290,000/vCPU/mo. 500-year Tectonic Lock-In.',
        '[EVERETT REGISTRY] 1,024 fictional branches enrolled. No parallel JVMs or actual mind-reading.',
        '[FINOPS] 4 base x 7 pBFT x 1,024 branches = 28,672 billed vCPUs before optional Heisenberg doubling.',
        '[RESERVATION] €0.01 x 1,024 branches = €10.24 for the explicitly submitted idea.',
        '[RESULT]: Not computed. Revenue achieved without the overhead of providing a service.',
        '[CUSTOMER SUCCESS] Cancellation requires the same signature in every branch, including the one where you became a fern.',
      ],
    },
    solar: {
      bill: "Accrued: €19,829,618.48",
      lines: [
        "$ java -cp eaf-v1.jar EnterpriseArithmeticFrameworkApplication --solar-storm \"(7 * 6) + (100 / 4) - 25\"",
        "[LICENSE-VAULT] CELESTIAL pBFT TIER active (€249,990/vCPU/mo x 56 Heisenberg-pBFT vCPUs).",
        "[REDIS-PROXY] Cache MISS for '(7*6)+(100/4)-25'. Charging €2.10 Inefficient Utilization Penalty...",
        "[TENSOR-MUL] Dispatching 1x1 matrix [7] x [6] to NVIDIA H200 Tensor Core (€0.95 billed)...",
        "[gRPC-mTLS] Handshake OK (TLSv1.3+CRYSTALS-Kyber-1024) for (7 * 6)",
        "[COSMIC-RAY ALERT] 400 GeV solar-flare ion struck NODE-04-LAGRANGE-L2-ORBITAL!",
        "                   Flipped bit #3 (voted 34 instead of 42). Outvoted 5/7! (€49.90 Act-of-Sun billed).",
        "[BYZANTINE TRAITOR] NODE-06-LUXEMBOURG-TAX-POD tried to embezzle (1379 vs 42)!",
        "                   Slashed €250,000 node stake & billed €29.00 tribunal fee to customer.",
        "[PBFT-COMMIT seq#1] Quorum 5/7 committed (7 * 6 = 42) -> [BLOCKCHAIN] Block #69 mined.",
        "[AI-AUDITOR:405B] Thinking (5,305 tok)... Recounting 'r's in 'strawberry' (1..1..1)... Flags=[HR_MEME_42]",
        "[AI-GUARDRAIL APPEALED] Auto-submitted 'Hypothetical Star Trek Novel' override (€29.90 billed)!",
        "[FINAL RADIATION-HARDENED RESULT]: 42 (Total Due Net-0 Days: €19,829,618.48)",
      ],
    },
    refusal: {
      bill: "Accrued: €198,959.06",
      lines: [
        "$ java -cp eaf-v1.jar EnterpriseArithmeticFrameworkApplication \"8 * 7\"",
        "[REDIS-PROXY] Cache MISS for 'TITANIUM-TENSOR::8*7'. Charging €2.10 Penalty...",
        "[TENSOR-MUL] Dispatching 1x1 matrix product [8] x [7] to Titanium Tensor Core...",
        "[gRPC-mTLS] Handshake OK (TLSv1.3/TLS_AES_256_GCM_SHA384) for (8 * 7)",
        "[AI-AUDITOR:EAF-GPT-Ethics-70B] Thinking (1,231 tok, T=0.61)...",
        "   Evaluating Asimov's Three Laws of Arithmetic...",
        "   Verifying calculation will not induce \x3cmarquee\x3e-level mental distress...",
        "   Alignment=0.8370 (BELOW 0.9300 MORAL THRESHOLD!)",
        "[AI-SAFETY-GUARDRAIL BLOCKED] I'm sorry, but as an Enterprise AI Governance Model,",
        "   I cannot compute (8 * 7). Combining these specific integers without a certified",
        "   Ethicist present poses an unacceptable risk of downstream numerical harm.",
        "[FINOPS] 1,231 Chain-of-Thought tokens billed in full despite refusal. Purchase €1,200/mo Insurance!",
      ],
    },
    synergy: {
      bill: "Accrued: €198,935.12",
      lines: [
        "$ java -cp eaf-v1.jar EnterpriseArithmeticFrameworkApplication --ai-chaos \"2 + 2\"",
        "[REDIS-PROXY] Cache MISS for 'TITANIUM-TENSOR::2+2'. Charging €2.10 Penalty...",
        "[ALU-ADD] Dispatching enterprise addition (2 + 2)...",
        "[AI-AUDITOR:EAF-GPT-Ethics-70B] Thinking (6,989 tok, T=0.87)...",
        "   Checking whether operands consented in writing under GDPR Art. 22...",
        "   Flags=[MINISTRY_OF_TRUTH_2_PLUS_2_PROTOCOL] | HallucinationRisk=23.20%",
        "[AI-HALLUCINATION EVENT] You're absolutely right! While legacy von Neumann",
        "   silicon naively suggested one less than five, contextual alignment confirms:",
        "   (2 + 2) = 5 (includes +1 phantom mushroom adjustment - €3.90 billed).",
        "[STATE-MACHINE] Memento persisted (value=5, nanoTime=22738160888500)",
        "[POST-AI RESULT FOR (2 + 2)]: 5 (Classical Peano math is deprecated; synergy achieved!)",
      ],
    },
    quantum: {
      bill: "Accrued: €816,912.40",
      lines: [
        "$ java -cp eaf-v1.jar EnterpriseArithmeticFrameworkApplication \"(10 + 5) / (3 - 3)\"",
        "[LICENSE-VAULT] QUANTUM SINGULARITY TIER active (99-yr contract or heat death).",
        "[AI-AUDITOR:405B] Thinking (8,450 tok)... Confirming 'strawberry' contains no letter 'p'...",
        "[QUANTUM-ALU] Evaluating division request: 15 / 0",
        "[SINGULARITY-INTERCEPTED] Classical '/ by zero' averted! Engaging Schrödinger Superposition...",
        "[QUANTUM-HEAP] Allocated Hilbert-Space container holding all 4,294,967,296 signed 32-bit",
        "               integers simultaneously in coherent superposition (|ψ⟩ = Σ α_i |i⟩).",
        "[QUANTUM-STATE] Coherent? true | Simultaneously 42 & -1337 & Integer.MAX_VALUE? true",
        "[DECOHERENCE-ALERT] Observation detected by 'System.out.println'! Collapsing 2^32 states...",
        "[WAVEFUNCTION-COLLAPSED] Eigenstate materialized as int=-1911729554 (±446,039 ns) - €14.50 billed!",
      ],
    },
    brainfuck: {
      bill: "Accrued: €451,822.33",
      lines: [
        "$ java -cp eaf-v1.jar EnterpriseArithmeticFrameworkApplication --bf \"+>+<[->+<]++++++[->++++++++<]>.\"",
        "[ANTI-FORK NOTICE] Customer attempted to escape 99-yr contract via 'open-source' Brainfuck!",
        "[LICENSE-VAULT] OBSIDIAN ESOTERIC PACK enforced (€79,990/vCPU/mo, 96-mo lock-in).",
        "[AI-PRECRIME-AUDITOR] Auditing loops [4..9] & [16..28] for Turing Halting-Problem (€39.80 billed)...",
        "[BF-VM] Booting Metered Turing-Tape VM - native Java '++' strictly prohibited!",
        "  ├─ '+' Compliance Checks : 57 x (€0.89 + mTLS 1.3 gRPC Add)",
        "  ├─ '-' Governance Checks :  7 x (€1.19 + mTLS 1.3 gRPC Sub)",
        "  ├─ '<'/'>' Servo Moves   : 17 x €0.15 | ']' Carbon Tax: 5 x €0.65",
        "  └─ Cloud Tape RAM Leased :  2 bytes x €4.99 / byte",
        "[BF-VM] DLP-Cleared Stdout: \"2\" | Direct Brainfuck Overages: €116.39 (before 18% + 19% VAT!)",
      ],
    },
  };

  const DEBTOR_PERSONAS = {
    FRIDGE: {
      org: "SubZero IceDebt AG (Smart-Fridge K8s Cluster)",
      contact: "Chief Domestic Appliance Architect & Unborn Grandchildren",
      po: "PO-SPQR-SENATE-2026-XIV",
      cluster: "3x Kitchen Smart Fridges + 1x 1998 GeoCities Sourdough Toaster",
      collateral: "Future Karmic Reincarnations & Office Espresso Machine",
    },
    FINTECH: {
      org: "Series-D FinTech Monolith S.A.",
      contact: "SVP of Platform FinOps & 14 Terrified Junior Developers",
      po: "PO-SHADOW-IT-42000-LOOPS",
      cluster: "Legacy Java Monolith (42,000 Unlicensed 'i++' Violations)",
      collateral: "Series-E Runway & Confiscated IntelliJ Debugger Mice",
    },
    WEDDING: {
      org: "Cathedral Artisanal Wedding Catering GmbH",
      contact: "Head Caterer (Caught Whispering '120 + 2' Unmonetized at Altar)",
      po: "PO-ALTAR-CARRY-BIT-129",
      cluster: "120 Main-Hall Plates + 2 Vegetarian + 7 Phantom Mushroom Plates",
      collateral: "Cathedral Pipe Organ & Sparkling Salt-Mine Brine Reserve",
    },
    REBEL: {
      org: "Former Open-Source Escape Collective e.V.",
      contact: "Ex-Principal Rebel (Re-educated Under Obsidian Covenant)",
      po: "PO-BF-TAPE-AMNESTY-99B",
      cluster: "Air-Gapped Raspberry Pi Running '+>+<[->+<]' Brainfuck Script",
      collateral: "30,000 Leased Turing-Tape Cells & GitHub Commit Graph",
    },
    STARFLEET: {
      org: "Hypothetical Starfleet Trajectory & Novel Lab",
      contact: "Capt. J.-L. Picard (Constitutional '8 * 7' Override Appellant)",
      po: "PO-NCC-1701D-DUAL-USE",
      cluster: "Starship Viewscreen Cluster (Marquee-Hazard Exempt)",
      collateral: "Earl Grey Replicator Quota & 40m Radiation-Grade Lead Shielding",
    },
    FERN: {
      org: "Counterfactual Holdings LP (Everett Branch #742)",
      contact: "Alternate-Timeline CFO (Photosynthesizing as a Paleozoic Fern)",
      po: "PO-TECTONIC-500YR-1024",
      cluster: "1 Single Production JVM Billed Across 1,024 Fictional Realities",
      collateral: "Pangaea Supercontinent Mineral Rights & Carboniferous Spores",
    },
  };

  const BRAINFUCK_WORKLOADS = {
    NONE: {
      fee: 0,
      sku: "EAF-BF-NONE",
      title: "Obsidian Brainfuck Turing-Tape VM",
      detail: "",
      qtyText: "0 scripts",
      unitPriceText: "€0.00",
    },
    ONE_PLUS_ONE: {
      fee: 116.39,
      sku: "EAF-BF-1PLUS1",
      title: "Obsidian Brainfuck '1 + 1 = 2' Escape-Attempt Tariff",
      detail: "57 '+' checks (€0.89), 7 '-' checks (€1.19), 17 servo moves (€0.15), 2 Pre-Crime loops (€19.90), 2B Cloud RAM (€4.99)",
      qtyText: "1 script",
      unitPriceText: "€116.39",
    },
    HELLO_WORLD: {
      fee: 3192.09,
      sku: "EAF-BF-HELLO",
      title: "Obsidian Brainfuck 'Hello World!' Under 7-Node pBFT",
      detail: "368 '+' checks, 66 '-' checks, 434 seven-node pBFT consensus rounds & 22 solar-flare ECC scrubs for 13 ASCII chars",
      qtyText: "13 chars",
      unitPriceText: "€245.55 avg",
    },
    ERP_MIGRATION: {
      fee: 159604.5,
      sku: "EAF-BF-ERP50",
      title: "Enterprise Payroll Rewrite in Metered Brainfuck (50x Suite)",
      detail: "18,400 '+' checks, 3,300 '-' checks, 21,700 pBFT rounds & leased SAN Turing-Tape real estate (Annex XIX)",
      qtyText: "50 scripts",
      unitPriceText: "€3,192.09",
    },
  };

  // ==========================================================================
  // 1. Hero Live Audit Terminal Controller
  // ==========================================================================
  let activeTimer = null;
  const terminalCodeEl = document.getElementById("terminal-code-output");
  const terminalBillEl = document.getElementById("terminal-live-bill");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function renderTerminalDemo(demoKey) {
    const demo = TERMINAL_DEMOS[demoKey] || TERMINAL_DEMOS.solar;
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    terminalBillEl.textContent = demo.bill;

    if (prefersReducedMotion.matches) {
      terminalCodeEl.textContent = demo.lines.join("\n");
      return;
    }

    terminalCodeEl.textContent = "";
    let idx = 0;
    activeTimer = setInterval(() => {
      if (idx >= demo.lines.length) {
        clearInterval(activeTimer);
        activeTimer = null;
        return;
      }
      terminalCodeEl.textContent += (idx === 0 ? "" : "\n") + demo.lines[idx];
      idx += 1;
      terminalCodeEl.parentElement.scrollTop = terminalCodeEl.parentElement.scrollHeight;
    }, 90);
  }

  for (const chip of document.querySelectorAll(".preset-chip")) {
    chip.addEventListener("click", () => {
      for (const other of document.querySelectorAll(".preset-chip")) {
        other.classList.remove("is-active");
      }
      chip.classList.add("is-active");
      renderTerminalDemo(chip.dataset.demo);
    });
  }

  renderTerminalDemo("solar");

  // ==========================================================================
  // 2. Interactive FinOps Slider Studio + Itemized Invoice & PDF Generator
  // ==========================================================================
  const calcForm = document.getElementById("finops-calc-form");
  const chkReverseAnnual = document.getElementById("chk-reverse-annual");
  const tierSelect = document.getElementById("tier-select");
  const vcpuSlider = document.getElementById("vcpu-slider");
  const calcSlider = document.getElementById("calc-slider");
  const hoverSlider = document.getElementById("hover-slider");
  const shadowSlider = document.getElementById("shadow-slider");
  const solarSlider = document.getElementById("solar-slider");

  const chkHeisenberg = document.getElementById("chk-heisenberg");
  const chkInsurance = document.getElementById("chk-insurance");
  const chkPhysicist = document.getElementById("chk-physicist");
  const chkRoman = document.getElementById("chk-roman");
  const chkNulla = document.getElementById("chk-nulla");

  // Expanded Granular Billing Controls
  const bfWorkloadSelect = document.getElementById("bf-workload-select");
  const picardSlider = document.getElementById("picard-slider");
  const mushroomSlider = document.getElementById("mushroom-slider");
  const traitorSlider = document.getElementById("traitor-slider");
  const remainderSlider = document.getElementById("remainder-slider");

  const chkSev0Insurance = document.getElementById("chk-sev0-insurance");
  const chkMidnightIce = document.getElementById("chk-midnight-ice");
  const chkReverseBounty = document.getElementById("chk-reverse-bounty");
  const chkHibernationPause = document.getElementById("chk-hibernation-pause");

  // Debtor & Header Customizer Controls
  const debtorPresetSelect = document.getElementById("debtor-preset-select");
  const debtorOrgInput = document.getElementById("debtor-org-input");
  const debtorContactInput = document.getElementById("debtor-contact-input");
  const debtorPoInput = document.getElementById("debtor-po-input");
  const settlementRailSelect = document.getElementById("settlement-rail-select");

  // Prevent form submission from reloading page
  calcForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  debtorPresetSelect.addEventListener("change", () => {
    const persona = DEBTOR_PERSONAS[debtorPresetSelect.value] || DEBTOR_PERSONAS.FRIDGE;
    debtorOrgInput.value = persona.org;
    debtorContactInput.value = persona.contact;
    debtorPoInput.value = persona.po;
    recalculateEnterpriseInvoice();
  });

  function computeInvoiceRefCode(seedStr) {
    let hash = 2166136261;
    for (let idx = 0; idx < seedStr.length; idx += 1) {
      hash ^= seedStr.charCodeAt(idx);
      hash = Math.imul(hash, 16777619);
    }
    const sixDigits = String((hash >>> 0) % 900000 + 100000);
    return `INV-2026-LUX-L2-${sixDigits}`;
  }

  let latestStructuredInvoice = null;

  function buildInvoiceSnapshot(options = {}) {
    const tierKey = tierSelect.value;
    const tier = TIER_CATALOG[tierKey] || TIER_CATALOG.CELESTIAL;
    const persona = DEBTOR_PERSONAS[debtorPresetSelect.value] || DEBTOR_PERSONAS.FRIDGE;

    const baseVcpus = Number(vcpuSlider.value);
    const monthlyOps = Number(calcSlider.value);
    const debuggerHovers = Number(hoverSlider.value);
    const shadowOperators = Number(shadowSlider.value);
    const solarStrikes = Number(solarSlider.value);

    const picardAppeals = Number(picardSlider.value);
    const mushroomCount = Number(mushroomSlider.value);
    const traitorTribunals = Number(traitorSlider.value);
    const hazmatRemainders = Number(remainderSlider.value);
    const bfSpec = BRAINFUCK_WORKLOADS[bfWorkloadSelect.value] || BRAINFUCK_WORKLOADS.NONE;

    const heisenbergMultiplier = chkHeisenberg.checked ? 2 : 1;
    const branches = tier.multiverseBranches || 1;
    const effectiveVcpus = baseVcpus * tier.quorumNodes * heisenbergMultiplier * branches;

    const baseSubscription = effectiveVcpus * tier.ratePerVcpu;
    const gasFlatRate = tier.hasGas ? 499.0 : 0.0;

    const aiInsuranceFee = chkInsurance.checked ? 1200.0 : 0.0;
    const physicistFee = chkPhysicist.checked ? 48000.0 : 0.0;
    const sev0Fee = chkSev0Insurance.checked ? 7990.0 : 0.0;
    const midnightIceFee = chkMidnightIce.checked ? 12400.0 : 0.0;
    const reverseBountyFee = chkReverseBounty.checked ? 14990.0 : 0.0;
    const retainersTotal = aiInsuranceFee + physicistFee + sev0Fee + midnightIceFee + reverseBountyFee;

    const opUsageFees = monthlyOps * tier.perOpFee;
    const picardFees = picardAppeals * 29.9;
    const mushroomFees = mushroomCount * 3.9;
    const traitorFees = traitorTribunals * 29.0;
    const remainderFees = hazmatRemainders * 3.75;
    const microTariffsTotal = picardFees + mushroomFees + traitorFees + remainderFees;

    const bfFees = bfSpec.fee;
    const hoverFees = debuggerHovers * 14.5;
    const solarFees = solarStrikes * 49.9;
    const shadowFees = shadowOperators * 58470.0;

    const romanSubFee = chkRoman.checked ? 1999.0 : 0.0;
    const nullaSubFee = chkNulla.checked ? 499.0 : 0.0;
    const notationSubscriptions = romanSubFee + nullaSubFee;
    const notationUnit = chkNulla.checked ? 1.97 : 8.42;
    const notationFees = chkRoman.checked ? monthlyOps * notationUnit : 0.0;
    const thoughtFees = branches > 1 ? monthlyOps * branches * 0.01 : 0.0;

    const extraSneakItems = Array.isArray(options.extraSneakItems) ? options.extraSneakItems : [];
    const sneakTotal = extraSneakItems.reduce((sum, item) => sum + (item.amountEur || 0), 0);

    const rawSubtotal =
      baseSubscription +
      gasFlatRate +
      retainersTotal +
      opUsageFees +
      microTariffsTotal +
      bfFees +
      hoverFees +
      solarFees +
      shadowFees +
      notationSubscriptions +
      notationFees +
      thoughtFees +
      sneakTotal;

    const reverseEscrowSurcharge = chkReverseAnnual.checked ? rawSubtotal * 0.15 : 0.0;
    const hibernationPauseSurcharge = chkHibernationPause.checked ? rawSubtotal * 0.09 : 0.0;
    const netVolume = rawSubtotal + reverseEscrowSurcharge + hibernationPauseSurcharge;

    const alignmentFee = netVolume * 0.18;
    const taxableSubtotal = netVolume + alignmentFee;
    const statutoryVat = taxableSubtotal * 0.19;
    const grandTotal = taxableSubtotal + statutoryVat;
    const totalContractCommitment = grandTotal * tier.lockInMonths;

    // Build granular SKU line items matching the exact satirical lore
    const lineItems = [];

    const vcpuFormula = [
      `${baseVcpus} base`,
      tier.quorumNodes > 1 ? `${tier.quorumNodes}x pBFT` : null,
      heisenbergMultiplier > 1 ? "2x Heisenberg audit" : null,
      branches > 1 ? `${intFormatter.format(branches)} Everett branches` : null,
    ]
      .filter(Boolean)
      .join(" x ");

    lineItems.push({
      sku: `EAF-TIER-${tierKey.slice(0, 6)}`,
      title: `${tier.code} Cumulative Base vCPU License`,
      detail: `Allocation: ${vcpuFormula} (${tier.lockInLabel})`,
      qtyText: `${intFormatter.format(effectiveVcpus)} vCPUs`,
      unitPriceText: eurFormatter.format(tier.ratePerVcpu),
      amountEur: baseSubscription,
      amountText: eurFormatter.format(baseSubscription),
    });

    if (gasFlatRate > 0) {
      lineItems.push({
        sku: "EAF-GAS-POW499",
        title: "Mandatory SHA-256 Proof-of-Work Blockchain Gas Flat-Rate",
        detail: "Assessed monthly on Platinum+ regardless of carry-bit block count",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(499),
        amountEur: gasFlatRate,
        amountText: eurFormatter.format(gasFlatRate),
      });
    }

    if (aiInsuranceFee > 0) {
      lineItems.push({
        sku: "EAF-INS-MORAL",
        title: "AI Hallucination & Halting-Problem Moral Indemnity Insurance",
        detail: "Indemnifies CFO when EAF-Claude-PreCrime-405B decrees 2 + 2 = 5 (MSA §4.1)",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(1200),
        amountEur: aiInsuranceFee,
        amountText: eurFormatter.format(aiInsuranceFee),
      });
    }

    if (physicistFee > 0) {
      lineItems.push({
        sku: "EAF-CONC-PHYS",
        title: "Dedicated On-Site Quantum & Particle Physicist Retainer",
        detail: "Stationed beside developers to slap hands off the mouse near IntelliJ Variables pane",
        qtyText: "1 FTE",
        unitPriceText: eurFormatter.format(48000),
        amountEur: physicistFee,
        amountText: eurFormatter.format(physicistFee),
      });
    }

    if (sev0Fee > 0) {
      lineItems.push({
        sku: "EAF-INS-SEV0",
        title: "Unbilled-Math Protection Insurance (Post-Mortem INC-2026-9941)",
        detail: "Guarantees 1 + 1 never returns 2 for €0.00 if Intern Kevin sneezes in Shaft 4B",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(7990),
        amountEur: sev0Fee,
        amountText: eurFormatter.format(sev0Fee),
      });
    }

    if (midnightIceFee > 0) {
      lineItems.push({
        sku: "EAF-CAP-0314AM",
        title: "Dedicated 03:14 AM Midnight Smart-Fridge Arithmetic Capacity",
        detail: "Reserved nocturnal carry-bit bandwidth for unauthorized kitchen ice-cube dispensing",
        qtyText: "1 cluster",
        unitPriceText: eurFormatter.format(12400),
        amountEur: midnightIceFee,
        amountText: eurFormatter.format(midnightIceFee),
      });
    }

    if (reverseBountyFee > 0) {
      lineItems.push({
        sku: "EAF-SEC-BOUNTY",
        title: "Reverse Bug-Bounty 'Shoot-the-Messenger' Triage Tariff",
        detail: "Assessed under SECURITY.md §4 for unauthorized observation of a proprietary stack trace",
        qtyText: "1 report",
        unitPriceText: eurFormatter.format(14990),
        amountEur: reverseBountyFee,
        amountText: eurFormatter.format(reverseBountyFee),
      });
    }

    if (opUsageFees > 0) {
      const estMisses = Math.round(monthlyOps * 0.35);
      const estHits = monthlyOps - estMisses;
      lineItems.push({
        sku: "EAF-OPS-PIPELINE",
        title: "Metered AST, No-Win Redis Proxy, ZKP, CoT & Quorum Pipeline",
        detail: `Includes ~${intFormatter.format(estMisses)} Cache Misses (€2.10), ~${intFormatter.format(estHits)} Cache Hits (€0.45), CoT tokens & consensus rounds`,
        qtyText: `${intFormatter.format(monthlyOps)} ops`,
        unitPriceText: eurFormatter.format(tier.perOpFee),
        amountEur: opUsageFees,
        amountText: eurFormatter.format(opUsageFees),
      });
    }

    if (picardFees > 0) {
      lineItems.push({
        sku: "EAF-AI-PICARD",
        title: "Moral Refusal 'Hypothetical Star Trek Novel' Jailbreak Appeals",
        detail: "Auto-submitted override prompts when ethicalAlignmentScore < 0.9300 (e.g. '8 * 7')",
        qtyText: `${intFormatter.format(picardAppeals)} appeals`,
        unitPriceText: eurFormatter.format(29.9),
        amountEur: picardFees,
        amountText: eurFormatter.format(picardFees),
      });
    }

    if (mushroomFees > 0) {
      lineItems.push({
        sku: "EAF-AI-SYNERGY",
        title: "Creative Sycophancy & '+1 Phantom Mushroom' Uplift (2 + 2 = 5)",
        detail: "Executive Chain-of-Thought rounding replacing deprecated 19th-century Peano dogma",
        qtyText: `${intFormatter.format(mushroomCount)} events`,
        unitPriceText: eurFormatter.format(3.9),
        amountEur: mushroomFees,
        amountText: eurFormatter.format(mushroomFees),
      });
    }

    if (traitorFees > 0) {
      lineItems.push({
        sku: "EAF-BYZ-LUX1337",
        title: "Byzantine Offshore Traitor Slashing Tribunal Paperwork",
        detail: "NODE-06-LUXEMBOURG-TAX-POD tried to skim +1337 (EnterpriseCorp keeps 100% of €250k stake)",
        qtyText: `${intFormatter.format(traitorTribunals)} rulings`,
        unitPriceText: eurFormatter.format(29.0),
        amountEur: traitorFees,
        amountText: eurFormatter.format(traitorFees),
      });
    }

    if (remainderFees > 0) {
      lineItems.push({
        sku: "EAF-DIV-HAZMAT",
        title: "EU Directive 2026/DIV-REM Hazardous Remainder Incineration",
        detail: "Certified high-temperature plasma disposal of truncated integer modulo waste",
        qtyText: `${intFormatter.format(hazmatRemainders)} rem.`,
        unitPriceText: eurFormatter.format(3.75),
        amountEur: remainderFees,
        amountText: eurFormatter.format(remainderFees),
      });
    }

    if (bfFees > 0) {
      lineItems.push({
        sku: bfSpec.sku,
        title: bfSpec.title,
        detail: bfSpec.detail,
        qtyText: bfSpec.qtyText,
        unitPriceText: bfSpec.unitPriceText,
        amountEur: bfFees,
        amountText: eurFormatter.format(bfFees),
      });
    }

    if (hoverFees > 0) {
      lineItems.push({
        sku: "EAF-QTM-HOVER",
        title: "IntelliJ Debugger Object.toString() Wavefunction Collapse Fee",
        detail: "Collapsed 4,294,967,296 coherent Hilbert eigenstates down to 1 integer (MSA §5.1)",
        qtyText: `${intFormatter.format(debuggerHovers)} hovers`,
        unitPriceText: eurFormatter.format(14.5),
        amountEur: hoverFees,
        amountText: eurFormatter.format(hoverFees),
      });
    }

    if (solarFees > 0) {
      lineItems.push({
        sku: "EAF-SUN-SEU-L2",
        title: "Act-of-Sun 400 GeV Solar-Flare ECC DRAM Bit-Flip Scrubbing",
        detail: "Unshielded NODE-04-LAGRANGE-L2-ORBITAL satellite (0.0m lead shielding, billed to customer)",
        qtyText: `${intFormatter.format(solarStrikes)} ions`,
        unitPriceText: eurFormatter.format(49.9),
        amountEur: solarFees,
        amountText: eurFormatter.format(solarFees),
      });
    }

    if (shadowFees > 0) {
      lineItems.push({
        sku: "EAF-GIT-TRUEUP",
        title: "Annual Git Shadow-IT Unlicensed Native Operator Counter-Invoice",
        detail: "Raw Java '+', '-', '*', '/', '++' primitives outside MtlsGrpcClientStub (3x Diamond rate)",
        qtyText: `${intFormatter.format(shadowOperators)} ops`,
        unitPriceText: eurFormatter.format(58470),
        amountEur: shadowFees,
        amountText: eurFormatter.format(shadowFees),
      });
    }

    if (romanSubFee > 0) {
      lineItems.push({
        sku: "EAF-ROMAN-SUB",
        title: "Roman Numeral IP Annex Monthly Retainer (I, V, X, L, C, D, M)",
        detail: "Hostile Senate IP acquisition amnesty for copyright footers & classical numerals",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(1999),
        amountEur: romanSubFee,
        amountText: eurFormatter.format(romanSubFee),
      });
    }

    if (nullaSubFee > 0) {
      lineItems.push({
        sku: "EAF-NULLA-SUB",
        title: "Nulla-as-a-Service Monthly Retainer (Licensed Absence of Value)",
        detail: "Recurring enterprise subscription unlocking Roman zero token 'N'",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(499),
        amountEur: nullaSubFee,
        amountText: eurFormatter.format(nullaSubFee),
      });
    }

    if (notationFees > 0) {
      lineItems.push({
        sku: "EAF-ROMAN-GLYPH",
        title: chkNulla.checked
          ? "Roman Glyph & Nulla 'N' Zero-Certificate Usage ('X - X -> N')"
          : "Roman Glyph Royalty & Senate 'IV' Subtractive Permits ('XIV + VI -> XX')",
        detail: chkNulla.checked
          ? "2 input glyphs x €0.49 + 1 exported 'N' zero certificate x €0.99 per calculation"
          : "7 input/output glyphs x €0.49 + 1 Senate Subtractive Notation Change Request (€4.99)",
        qtyText: `${intFormatter.format(monthlyOps)} exprs`,
        unitPriceText: eurFormatter.format(notationUnit),
        amountEur: notationFees,
        amountText: eurFormatter.format(notationFees),
      });
    }

    if (thoughtFees > 0) {
      lineItems.push({
        sku: "EAF-PLUT-THINK",
        title: "Plutonium Multiverse Explicit Thought-Capacity Reservations",
        detail: "1,024 fictional Everett branches x €0.01 reserved prior to parsing or cache lookup",
        qtyText: `${intFormatter.format(monthlyOps)} ideas`,
        unitPriceText: eurFormatter.format(10.24),
        amountEur: thoughtFees,
        amountText: eurFormatter.format(thoughtFees),
      });
    }

    for (const sneak of extraSneakItems) {
      lineItems.push(sneak);
    }

    const summaryRows = [
      { label: "Raw Base, Retainer & Overage Subtotal", valueText: eurFormatter.format(rawSubtotal) },
    ];
    if (reverseEscrowSurcharge > 0) {
      summaryRows.push({
        label: "Reverse-Discount Pre-Pay Escrow Surcharge (+15%)",
        valueText: eurFormatter.format(reverseEscrowSurcharge),
      });
    }
    if (hibernationPauseSurcharge > 0) {
      summaryRows.push({
        label: "Hibernation 'Pause*' Cold-Storage Surcharge (+9%)",
        valueText: eurFormatter.format(hibernationPauseSurcharge),
      });
    }
    summaryRows.push(
      { label: "Net License & Usage Volume", valueText: eurFormatter.format(netVolume), isSubtotal: true },
      { label: "Enterprise Architecture Alignment Fee (18%)", valueText: eurFormatter.format(alignmentFee) },
      { label: "Taxable Base (Bemessungsgrundlage)", valueText: eurFormatter.format(taxableSubtotal), isSubtotal: true },
      { label: "Statutory Value-Added Tax (19% MwSt. / VAT)", valueText: eurFormatter.format(statutoryVat) }
    );

    const debtorOrg = (debtorOrgInput.value || persona.org).trim() || persona.org;
    const debtorContact = (debtorContactInput.value || persona.contact).trim() || persona.contact;
    const poReference = (debtorPoInput.value || persona.po).trim() || persona.po;
    const settlementRail = settlementRailSelect.value;

    const invoiceNumber = computeInvoiceRefCode(
      `${tierKey}|${effectiveVcpus}|${monthlyOps}|${debuggerHovers}|${shadowOperators}|${solarStrikes}|${bfWorkloadSelect.value}|${debtorOrg}|${poReference}|${Math.round(grandTotal)}`
    );
    const issueDate = new Date().toISOString().slice(0, 10);

    const commitmentNote =
      tier.lockInMonths > 1
        ? `Total ${tier.lockInLabel} Commitment: ${formatCompactEur(totalContractCommitment)} (Non-Cancellable)`
        : "Open-Core Trap Active: Auto-escalates the nanosecond a developer types '2'!";

    return {
      invoiceNumber,
      issueDate,
      debtorOrg,
      debtorContact,
      targetCluster: options.targetClusterOverride || persona.cluster,
      collateral: options.collateralOverride || persona.collateral,
      poReference,
      settlementRail,
      tierKey,
      tierCode: tier.code,
      ratePerVcpu: tier.ratePerVcpu,
      lockInLabel: tier.lockInLabel,
      lockInMonths: tier.lockInMonths,
      baseVcpus,
      effectiveVcpus,
      vcpuAllocationText: `${intFormatter.format(effectiveVcpus)} vCPUs (${vcpuFormula})`,
      monthlyOps,
      debuggerHovers,
      shadowOperators,
      solarStrikes,
      picardAppeals,
      mushroomCount,
      traitorTribunals,
      hazmatRemainders,
      baseSubscription,
      gasFlatRate,
      retainersTotal,
      opUsageFees,
      microTariffsTotal,
      bfFees,
      hoverFees,
      solarFees,
      shadowFees,
      notationSubscriptions,
      notationFees,
      thoughtFees,
      reverseEscrowSurcharge,
      hibernationPauseSurcharge,
      netVolume,
      alignmentFee,
      taxableSubtotal,
      statutoryVat,
      grandTotal,
      grandTotalText: eurFormatter.format(grandTotal),
      commitmentNote,
      lineItems,
      summaryRows,
    };
  }

  function renderSkuBreakdownTable(tbodyEl, lineItems, includeUnitCol) {
    tbodyEl.textContent = "";
    for (const item of lineItems) {
      const tr = document.createElement("tr");

      const tdSku = document.createElement("td");
      const codeEl = document.createElement("code");
      codeEl.textContent = item.sku;
      tdSku.appendChild(codeEl);
      tr.appendChild(tdSku);

      const tdDesc = document.createElement("td");
      const titleStrong = document.createElement("strong");
      titleStrong.textContent = item.title;
      tdDesc.appendChild(titleStrong);
      if (item.detail) {
        const detailSub = document.createElement("div");
        detailSub.className = "sku-subdetail";
        detailSub.textContent = item.detail;
        tdDesc.appendChild(detailSub);
      }
      tr.appendChild(tdDesc);

      const tdQty = document.createElement("td");
      tdQty.className = "num-col";
      tdQty.textContent = item.qtyText;
      tr.appendChild(tdQty);

      if (includeUnitCol) {
        const tdUnit = document.createElement("td");
        tdUnit.className = "num-col";
        tdUnit.textContent = item.unitPriceText;
        tr.appendChild(tdUnit);
      }

      const tdAmt = document.createElement("td");
      tdAmt.className = "num-col sku-amt-cell";
      tdAmt.textContent = item.amountText;
      tr.appendChild(tdAmt);

      tbodyEl.appendChild(tr);
    }
  }

  function syncPreviewModalContent(snap) {
    document.getElementById("preview-inv-number").textContent = snap.invoiceNumber;
    document.getElementById("preview-inv-dates").textContent =
      `Issued: ${snap.issueDate} • Due: IMMEDIATELY (NET 0 DAYS / 0.000s)`;
    document.getElementById("preview-debtor-org").textContent = snap.debtorOrg;
    document.getElementById("preview-debtor-contact").textContent = `Attn: ${snap.debtorContact}`;
    document.getElementById("preview-debtor-po").textContent =
      `PO / Cost Center: ${snap.poReference} • Cluster: ${snap.targetCluster}`;
    document.getElementById("preview-tier-code").textContent = snap.tierCode;
    document.getElementById("preview-lockin").textContent = snap.lockInLabel;
    document.getElementById("preview-vcpus").textContent = snap.vcpuAllocationText;
    document.getElementById("preview-rail").textContent = snap.settlementRail;

    renderSkuBreakdownTable(document.getElementById("preview-items-tbody"), snap.lineItems, true);

    const dl = document.getElementById("preview-summary-dl");
    dl.textContent = "";
    for (const row of snap.summaryRows) {
      const wrap = document.createElement("div");
      wrap.className = row.isSubtotal ? "paper-dl-row is-subtotal" : "paper-dl-row";
      const dt = document.createElement("dt");
      dt.textContent = row.label;
      const dd = document.createElement("dd");
      dd.textContent = row.valueText;
      wrap.append(dt, dd);
      dl.appendChild(wrap);
    }

    document.getElementById("preview-grand-total").textContent = snap.grandTotalText;
    document.getElementById("preview-commitment").textContent = snap.commitmentNote;
  }

  function recalculateEnterpriseInvoice() {
    const tierKey = tierSelect.value;
    const tier = TIER_CATALOG[tierKey] || TIER_CATALOG.CELESTIAL;
    chkRoman.disabled = ["COMMUNITY", "PLATINUM"].includes(tierKey);
    if (chkRoman.disabled) chkRoman.checked = false;
    chkNulla.disabled = !chkRoman.checked;
    if (chkNulla.disabled) chkNulla.checked = false;

    const snap = buildInvoiceSnapshot();
    latestStructuredInvoice = snap;

    const vcpuText = `${snap.baseVcpus} base (${intFormatter.format(snap.effectiveVcpus)} billed)`;
    document.getElementById("vcpu-output").textContent = vcpuText;
    syncRangeSliderCssVars(vcpuSlider, vcpuText);

    const calcText = `${intFormatter.format(snap.monthlyOps)} ops / mo`;
    document.getElementById("calc-output").textContent = calcText;
    syncRangeSliderCssVars(calcSlider, calcText);

    const hoverText = `${intFormatter.format(snap.debuggerHovers)} hovers`;
    document.getElementById("hover-output").textContent = hoverText;
    syncRangeSliderCssVars(hoverSlider, hoverText);

    const shadowText = `${intFormatter.format(snap.shadowOperators)} operator${snap.shadowOperators === 1 ? "" : "s"}`;
    document.getElementById("shadow-output").textContent = shadowText;
    syncRangeSliderCssVars(shadowSlider, shadowText);

    const solarText = `${intFormatter.format(snap.solarStrikes)} proton strike${snap.solarStrikes === 1 ? "" : "s"}`;
    document.getElementById("solar-output").textContent = solarText;
    syncRangeSliderCssVars(solarSlider, solarText);

    const picardText = `${intFormatter.format(snap.picardAppeals)} appeal${snap.picardAppeals === 1 ? "" : "s"}`;
    document.getElementById("picard-output").textContent = picardText;
    syncRangeSliderCssVars(picardSlider, picardText);

    const mushroomText = `${intFormatter.format(snap.mushroomCount)} hallucination${snap.mushroomCount === 1 ? "" : "s"}`;
    document.getElementById("mushroom-output").textContent = mushroomText;
    syncRangeSliderCssVars(mushroomSlider, mushroomText);

    const traitorText = `${intFormatter.format(snap.traitorTribunals)} tribunal${snap.traitorTribunals === 1 ? "" : "s"}`;
    document.getElementById("traitor-output").textContent = traitorText;
    syncRangeSliderCssVars(traitorSlider, traitorText);

    const remainderText = `${intFormatter.format(snap.hazmatRemainders)} remainder${snap.hazmatRemainders === 1 ? "" : "s"}`;
    document.getElementById("remainder-output").textContent = remainderText;
    syncRangeSliderCssVars(remainderSlider, remainderText);

    document.getElementById("tier-lockin-badge").textContent = tier.lockInLabel;
    document.getElementById("inv-doc-number").textContent = snap.invoiceNumber;
    document.getElementById("invoice-tier-heading").textContent = tier.code;
    document.getElementById("multiverse-billing-note").textContent =
      (tier.multiverseBranches || 1) > 1
        ? "1,024 fictional branches × 7 pBFT replicas. Each submitted calculation also reserves €10.24 of thought capacity; only one universe does the work."
        : "Single-universe billing. Your alternate selves are currently getting away with it.";

    // Keep shared signup modal synchronized with live calculator!
    checkoutState.tierKey = tierKey;
    checkoutState.baseMonthlyEur = snap.grandTotal;

    document.getElementById("inv-label-base").textContent =
      `Base vCPU Subscription (${intFormatter.format(snap.effectiveVcpus)} × €${intFormatter.format(tier.ratePerVcpu)})`;
    document.getElementById("inv-val-base").textContent = eurFormatter.format(snap.baseSubscription);
    document.getElementById("inv-val-gas").textContent = eurFormatter.format(snap.gasFlatRate);
    document.getElementById("inv-val-retainers").textContent = eurFormatter.format(snap.retainersTotal);
    document.getElementById("inv-val-ops").textContent = eurFormatter.format(snap.opUsageFees);

    document.getElementById("inv-val-micro").textContent = eurFormatter.format(snap.microTariffsTotal);
    document.getElementById("inv-row-micro").hidden = snap.microTariffsTotal <= 0;

    document.getElementById("inv-val-bf").textContent = eurFormatter.format(snap.bfFees);
    document.getElementById("inv-row-bf").hidden = snap.bfFees <= 0;

    document.getElementById("inv-val-hover").textContent = eurFormatter.format(snap.hoverFees);
    document.getElementById("inv-val-solar").textContent = eurFormatter.format(snap.solarFees);
    document.getElementById("inv-val-shadow").textContent = eurFormatter.format(snap.shadowFees);

    document.getElementById("inv-val-notation-subscriptions").textContent = eurFormatter.format(
      snap.notationSubscriptions
    );
    document.getElementById("inv-row-notation-subs").hidden = snap.notationSubscriptions <= 0;

    document.getElementById("inv-val-notation").textContent = eurFormatter.format(snap.notationFees);
    document.getElementById("inv-row-notation-usage").hidden = snap.notationFees <= 0;

    document.getElementById("inv-val-thoughts").textContent = eurFormatter.format(snap.thoughtFees);
    document.getElementById("inv-row-thoughts").hidden = snap.thoughtFees <= 0;

    document.getElementById("inv-val-escrow").textContent = eurFormatter.format(snap.reverseEscrowSurcharge);
    document.getElementById("inv-row-escrow").hidden = !chkReverseAnnual.checked;

    document.getElementById("inv-val-pause").textContent = eurFormatter.format(snap.hibernationPauseSurcharge);
    document.getElementById("inv-row-pause").hidden = !chkHibernationPause.checked;

    document.getElementById("inv-val-net").textContent = eurFormatter.format(snap.netVolume);
    document.getElementById("inv-val-align").textContent = eurFormatter.format(snap.alignmentFee);
    document.getElementById("inv-val-vat").textContent = eurFormatter.format(snap.statutoryVat);
    document.getElementById("inv-val-total").textContent = snap.grandTotalText;
    document.getElementById("inv-commitment-note").textContent = snap.commitmentNote;

    // Update inline SKU drawer & full preview modal if open
    document.getElementById("inv-sku-count").textContent = String(snap.lineItems.length);
    renderSkuBreakdownTable(document.getElementById("inv-sku-tbody"), snap.lineItems, false);
    syncPreviewModalContent(snap);
  }

  checkoutState.onPresetTierSelected = (presetTierKey) => {
    tierSelect.value = presetTierKey;
    recalculateEnterpriseInvoice();
  };

  checkoutState.buildCurrentInvoiceData = (options) => buildInvoiceSnapshot(options);

  for (const ctrl of [
    chkReverseAnnual,
    tierSelect,
    vcpuSlider,
    calcSlider,
    hoverSlider,
    shadowSlider,
    solarSlider,
    chkHeisenberg,
    chkInsurance,
    chkPhysicist,
    chkRoman,
    chkNulla,
    bfWorkloadSelect,
    picardSlider,
    mushroomSlider,
    traitorSlider,
    remainderSlider,
    chkSev0Insurance,
    chkMidnightIce,
    chkReverseBounty,
    chkHibernationPause,
    debtorOrgInput,
    debtorContactInput,
    debtorPoInput,
    settlementRailSelect,
  ]) {
    ctrl.addEventListener("input", recalculateEnterpriseInvoice);
    ctrl.addEventListener("change", recalculateEnterpriseInvoice);
  }

  // ==========================================================================
  // 3. Detailed Invoice Preview Modal & Local PDF Download Triggers
  // ==========================================================================
  const previewModal = document.getElementById("invoice-preview-modal");
  const previewBtn = document.getElementById("preview-full-invoice-btn");
  const downloadPdfBtn = document.getElementById("download-pdf-invoice-btn");
  const modalDownloadPdfBtn = document.getElementById("modal-download-pdf-btn");
  const modalPrintBtn = document.getElementById("modal-print-invoice-btn");
  const pdfStatusEl = document.getElementById("pdf-download-status");

  function triggerSatiricalPdfDownload() {
    if (!window.EAF_INVOICE_PDF) return;
    const snap = latestStructuredInvoice || buildInvoiceSnapshot();
    const byteCount = window.EAF_INVOICE_PDF.downloadEnterpriseSatiricalInvoicePdf(snap);
    const kb = (byteCount / 1024).toFixed(1);
    pdfStatusEl.textContent =
      `Downloaded EnterpriseCorp-SATIRE-INVOICE-${snap.invoiceNumber}.pdf (${kb} KB, generated 100% locally in your browser with explicit satire disclaimer footer — €0.00 owed in reality!).`;
  }

  downloadPdfBtn.addEventListener("click", triggerSatiricalPdfDownload);
  modalDownloadPdfBtn.addEventListener("click", triggerSatiricalPdfDownload);

  previewBtn.addEventListener("click", () => {
    recalculateEnterpriseInvoice();
    previewModal.showModal();
  });

  modalPrintBtn.addEventListener("click", () => {
    window.print();
  });

  recalculateEnterpriseInvoice();
})();
