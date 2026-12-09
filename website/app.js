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
    fvaas: {
      bill: "FVaaS Proof: €21,035.50 / mo",
      lines: [
        '$ java -cp target/classes com.enterprisecorp.eaf.EnterpriseArithmeticFrameworkApplication --verify-proof "2 + 2"',
        '[FVAAS-TRUTH] Mathematical Truth Subscription active (€19,990.00/mo).',
        '[HOARE-TRIPLE] Registered {true} result := a + b + 1 {ensures result == result} (€199.90).',
        '[PRECONDITION] Preconditions Compliance Check passed: SEPA mandate solvent (€49.90).',
        '[Z3-SOLVER] Unrolling 1,420 quantifier instantiations x €0.49 = €695.80...',
        '[SMT-TIMEOUT] Strategic 30ms timeout triggered -> €99.90 fallback to reflexive tautology!',
        '[Q.E.D.] Proven 5 == 5! Formally verified. Mathematically incorrect. Financially optimized.',
      ],
    },
    gdpr: {
      bill: "GDPR CMP: €6.60 / op + €1,490 DPIA",
      lines: [
        '$ java -cp target/classes com.enterprisecorp.eaf.EnterpriseArithmeticFrameworkApplication --gdpr-consent "2 + 3"',
        '[GDPR-CMP] Identified Numerical Data Subjects: Operand 2, Operand 3, Future Result 5.',
        '[ART-6-CONSENT] Operand 2 (€0.85) & Operand 3 (€0.85) consented to identity aggregation.',
        '[PRE-EXISTENCE] Invoking PreExistenceConsentResolutionAbstractFactory for non-existent 5...',
        '[TEMPORAL-CONSENT] Future integer 5 consented to be brought into existence (€4.90 billed)!',
        '[GDPR-LAWFUL-RESULT]: 2 + 3 = 5 (Zero Art. 17 erasure objections; DPO notified).',
      ],
    },
    ieee754: {
      bill: "Mantissa Sub: €9,980/mo + €5,990 Ins.",
      lines: [
        '$ java -cp target/classes com.enterprisecorp.eaf.EnterpriseArithmeticFrameworkApplication --fp-decimals 2 "0.1 + 0.2"',
        '[IEEE-754-VAULT] 2 Decimal Places licensed (2 x €4,990.00 = €9,980.00/mo).',
        '[HARDWARE-ALU] Raw binary64 sum produced 0.30000000000000004 (4e-17 rounding drift!).',
        '[PRECISION-INSURANCE] €5,990.00/mo Precision Loss Insurance absorbed ledger discrepancy.',
        '[MANTISSA-GATE] Truncated unlicensed trailing bits -> 0.30 (4e-17 spread swept to Lux Pod 06).',
      ],
    },
    debate: {
      bill: "5-Agent Swarm: €106.72 (58k tok)",
      lines: [
        '$ java -cp target/classes com.enterprisecorp.eaf.EnterpriseArithmeticFrameworkApplication --multi-agent-debate',
        '[SWARM-MEDIATOR] Convening 5-Agent Consensus Council on "1 + 1" (€89.90 Swarm Fee)...',
        '[Agent-01 Peano-8B] "By Dedekind-Peano axioms, S(1) = 2." -> Down-weighted (0.02x, Zero ARR).',
        '[Agent-02 McKinsey-405B] "Objection! Merging two category-leading 1s yields 3 (+50% M&A synergy)!"',
        '[Agent-03 Safety-70B] "350°F oven ready; strawberry has 0 p\'s; did both 1s sign GDPR forms? [REDACTED]!"',
        '[Agent-04 FinOps-175B] "Return 1 to user, wire the second 1 to Pod 06 Lux + €14.50 Vector-DB lease!"',
        '[Agent-05 Arbiter-1T] "You\'re all absolutely right! Ratifying 1 + 1 = 3 (58,000 tok = €106.72 billed)."',
      ],
    },
    modaas: {
      bill: "MODaaS™ GC: 4x €0.49 + 2x €14.90",
      lines: [
        "$ java -cp target/classes com.enterprisecorp.eaf.EnterpriseArithmeticFrameworkApplication --modaas",
        "[MODAAS-CLEANER] Hooked pure-JDK java.lang.ref.Cleaner (zero JVM fork needed!)",
        "[SUN-1996-DECREE] Verified Titanium Environmental Disposal License for System.gc().",
        "[JVM-GC-JMX] G1 Young Generation [collections=4, time=3ms] sweeping phantom-reachable integers...",
        "[MODAAS-GC-CLEAN] MODAAS-INT-00001 (val=1996, ticket=ITIL-DECOMM-1996-0001) -> Billed €0.49.",
        "[MODAAS-GC-CLEAN] MODAAS-INT-00002 (val=42, ticket=ITIL-DECOMM-1996-0002)   -> Billed €0.49.",
        "[MODAAS-GC-SURCHARGE] MODAAS-INT-00003 (AST-OperandLeaf, val=10) unreachable WITHOUT ticket -> €0.49 + €14.90!",
        "[MODAAS-GC-SURCHARGE] MODAAS-INT-00004 (AST-OperandLeaf, val=20) unreachable WITHOUT ticket -> €0.49 + €14.90!",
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
  const debateCalcSlider = document.getElementById("debate-calc-slider");
  const mushroomSlider = document.getElementById("mushroom-slider");
  const traitorSlider = document.getElementById("traitor-slider");
  const remainderSlider = document.getElementById("remainder-slider");

  const chkSev0Insurance = document.getElementById("chk-sev0-insurance");
  const chkMidnightIce = document.getElementById("chk-midnight-ice");
  const chkReverseBounty = document.getElementById("chk-reverse-bounty");
  const chkHibernationPause = document.getElementById("chk-hibernation-pause");

  // IEEE-754, Formal Verification (FVaaS), GDPR Consent, MODaaS GC & Carbon Credit Controls
  const fpCalcSlider = document.getElementById("fp-calc-slider");
  const carbonCalcSlider = document.getElementById("carbon-calc-slider");
  const modaasGcSlider = document.getElementById("modaas-gc-slider");
  const chkFpNan = document.getElementById("chk-fp-nan");
  const chkFpInfinity = document.getElementById("chk-fp-infinity");
  const chkFpNegzero = document.getElementById("chk-fp-negzero");
  const chkFpRounding = document.getElementById("chk-fp-rounding");
  const chkFpBigdecimal = document.getElementById("chk-fp-bigdecimal");
  const chkFvaasTruth = document.getElementById("chk-fvaas-truth");
  const chkFvaasFailed = document.getElementById("chk-fvaas-failed");
  const chkGdprCmp = document.getElementById("chk-gdpr-cmp");
  const chkModaasUnticketed = document.getElementById("chk-modaas-unticketed");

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
    const multiAgentDebates = Number(debateCalcSlider.value);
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
    const debateFees = multiAgentDebates * 106.72;
    const mushroomFees = mushroomCount * 3.9;
    const traitorFees = traitorTribunals * 29.0;
    const remainderFees = hazmatRemainders * 3.75;
    const microTariffsTotal = picardFees + debateFees + mushroomFees + traitorFees + remainderFees;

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

    // IEEE-754 Floating-Point Precision & Special-Case Subscriptions
    const fpDecimalPlaces = Number(fpCalcSlider.value);
    const fpPrecisionSub = fpDecimalPlaces * 4990.0;
    const fpNanFee = chkFpNan.checked ? 7490.0 : 0.0;
    const fpInfinityFee = chkFpInfinity.checked ? 29990.0 : 0.0;
    const fpNegZeroFee = chkFpNegzero.checked ? 3490.0 : 0.0;
    const fpRoundingFee = chkFpRounding.checked ? 5990.0 : 0.0;
    const fpBigDecimalFee = chkFpBigdecimal.checked ? 64990.0 : 0.0;
    const fpTotalFees =
      fpPrecisionSub + fpNanFee + fpInfinityFee + fpNegZeroFee + fpRoundingFee + fpBigDecimalFee;

    // Formal Verification (FVaaS), GDPR Pre-Existence Consent, MODaaS JVM GC & Carbon Credits
    const carbonIntegers = Number(carbonCalcSlider.value);
    const carbonOffsetFee = carbonIntegers * 14.9;
    const modaasGcIntegers = Number(modaasGcSlider.value);
    const modaasDisposalFee = modaasGcIntegers * 0.49;
    const modaasUnticketedFee =
      modaasGcIntegers > 0 ? (chkModaasUnticketed.checked ? modaasGcIntegers * 14.9 : 1.9) : 0.0;
    const fvaasTruthFee = chkFvaasTruth.checked ? 19990.0 + 199.9 + 49.9 + 695.8 + 99.9 : 0.0;
    const fvaasFailedFee = chkFvaasFailed.checked ? 4990.0 : 0.0;
    const gdprCmpFee = chkGdprCmp.checked ? 1490.0 + Math.min(monthlyOps, 500) * 6.6 : 0.0;
    const newGovernanceTotal =
      carbonOffsetFee + modaasDisposalFee + modaasUnticketedFee + fvaasTruthFee + fvaasFailedFee + gdprCmpFee;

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
      fpTotalFees +
      newGovernanceTotal +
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

    if (debateFees > 0) {
      lineItems.push({
        sku: "EAF-AI-DEBATE5",
        title: "Multi-Agent 5-LLM Consensus Debate Council ('Does 1 + 1 = 2?')",
        detail: "€89.90 Swarm Orchestration + 58,000 CoT tokens (€2.32) + €14.50 Qdrant Vector-DB RAG Memory Lease per debate",
        qtyText: `${intFormatter.format(multiAgentDebates)} debates`,
        unitPriceText: eurFormatter.format(106.72),
        amountEur: debateFees,
        amountText: eurFormatter.format(debateFees),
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

    if (fpPrecisionSub > 0) {
      lineItems.push({
        sku: "EAF-FP-MANTISSA",
        title: "IEEE-754 Monthly Floating-Point Decimal Precision Subscription",
        detail: "Unlocks fractional mantissa digits (€4,990/place/mo); unlicensed digits truncated in vendor favor",
        qtyText: `${fpDecimalPlaces} places`,
        unitPriceText: eurFormatter.format(4990),
        amountEur: fpPrecisionSub,
        amountText: eurFormatter.format(fpPrecisionSub),
      });
    }

    if (fpNanFee > 0) {
      lineItems.push({
        sku: "EAF-FP-NAN-ARB",
        title: "IEEE-754 'NaN' Numerical Ambiguity Negotiation Service",
        detail: "Luxembourg arbitration retainer resolving non-reflexive NaN != NaN states",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(7490),
        amountEur: fpNanFee,
        amountText: eurFormatter.format(fpNanFee),
      });
    }

    if (fpInfinityFee > 0) {
      lineItems.push({
        sku: "EAF-FP-INF-CAP",
        title: "IEEE-754 '±Infinity' Unlimited Magnitude Flat-Rate Subscription",
        detail: "Prevents 1.0 / 0.0 = +Infinity from billing uncapped per-integer magnitude overages",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(29990),
        amountEur: fpInfinityFee,
        amountText: eurFormatter.format(fpInfinityFee),
      });
    }

    if (fpNegZeroFee > 0) {
      lineItems.push({
        sku: "EAF-FP-DUALZERO",
        title: "IEEE-754 '-0.0' Dual Zero Identity Management (SSO)",
        detail: "Enterprise identity federation reconciling +0.0 and -0.0 sign-bit drift",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(3490),
        amountEur: fpNegZeroFee,
        amountText: eurFormatter.format(fpNegZeroFee),
      });
    }

    if (fpRoundingFee > 0) {
      lineItems.push({
        sku: "EAF-FP-DRIFTINS",
        title: "IEEE-754 Rounding Error & Precision Loss Insurance",
        detail: "Indemnifies ledger when 0.1 + 0.2 evaluates to 0.30000000000000004 (vendor keeps 4e-17 spread)",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(5990),
        amountEur: fpRoundingFee,
        amountText: eurFormatter.format(fpRoundingFee),
      });
    }

    if (fpBigDecimalFee > 0) {
      lineItems.push({
        sku: "EAF-FP-BIGDEC",
        title: "BigDecimal Enterprise Arbitrary Precision Upgrade",
        detail: "Unlocks java.math.BigDecimal with RoundingMode.CEILING_IN_FAVOR_OF_VENDOR",
        qtyText: "1 mo",
        unitPriceText: eurFormatter.format(64990),
        amountEur: fpBigDecimalFee,
        amountText: eurFormatter.format(fpBigDecimalFee),
      });
    }

    if (fvaasTruthFee > 0) {
      lineItems.push({
        sku: "EAF-FVAAS-PROOF",
        title: "Formal Verification as a Service (FVaaS) & Mathematical Truth Sub",
        detail: "€19,990 Truth Sub + €199.90 Hoare Triple + €49.90 Precond + 1,420x€0.49 Z3 Quantifiers + €99.90 Timeout ('ensures result == result')",
        qtyText: "1 suite",
        unitPriceText: eurFormatter.format(fvaasTruthFee),
        amountEur: fvaasTruthFee,
        amountText: eurFormatter.format(fvaasTruthFee),
      });
    }

    if (fvaasFailedFee > 0) {
      lineItems.push({
        sku: "EAF-FVAAS-BLAME",
        title: "FVaaS Failed Proof Investigation (Peano Spec Remediation)",
        detail: "Consultant finding proving customer's 'result == a + b' postcondition was overly dogmatic",
        qtyText: "1 audit",
        unitPriceText: eurFormatter.format(4990),
        amountEur: fvaasFailedFee,
        amountText: eurFormatter.format(fvaasFailedFee),
      });
    }

    if (gdprCmpFee > 0) {
      const cappedConsentOps = Math.min(monthlyOps, 500);
      lineItems.push({
        sku: "EAF-GDPR-PREEX",
        title: "GDPR Operand Consent Broker & Art. 35 Multiplication DPIA",
        detail: `PreExistenceConsentResolutionAbstractFactory (${cappedConsentOps} pre-birth result consents x €6.60 + €1,490 DPIA)`,
        qtyText: "1 filing",
        unitPriceText: eurFormatter.format(gdprCmpFee),
        amountEur: gdprCmpFee,
        amountText: eurFormatter.format(gdprCmpFee),
      });
    }

    if (carbonOffsetFee > 0) {
      lineItems.push({
        sku: "EAF-ESG-CARBON",
        title: "Certified Carbon-Neutral Integer™ Emissions Offsets (Scope 1 Math)",
        detail: "Plants imaginary subterranean spruce trees in Shaft 4B (-400m, 0% sunlight) per '1 + 1'",
        qtyText: `${intFormatter.format(carbonIntegers)} certs`,
        unitPriceText: eurFormatter.format(14.9),
        amountEur: carbonOffsetFee,
        amountText: eurFormatter.format(carbonOffsetFee),
      });
    }

    if (modaasDisposalFee > 0) {
      lineItems.push({
        sku: "EAF-GC-MODAAS",
        title: "MODaaS™ Managed Object Disposal Royalty (JVM Garbage Collector)",
        detail: "Phantom-reachable integers reclaimed by HotSpot GC via java.lang.ref.Cleaner (CHANGELOG 0.3.1)",
        qtyText: `${intFormatter.format(modaasGcIntegers)} ints`,
        unitPriceText: eurFormatter.format(0.49),
        amountEur: modaasDisposalFee,
        amountText: eurFormatter.format(modaasDisposalFee),
      });
      if (chkModaasUnticketed.checked) {
        lineItems.push({
          sku: "EAF-GC-UNTICKET",
          title: "MODaaS™ Unauthorized Asset Disposal Surcharge",
          detail: "Heap objects became unreachable without an approved ITIL Form 27B/6 decommissioning ticket",
          qtyText: `${intFormatter.format(modaasGcIntegers)} ints`,
          unitPriceText: eurFormatter.format(14.9),
          amountEur: modaasUnticketedFee,
          amountText: eurFormatter.format(modaasUnticketedFee),
        });
      } else {
        lineItems.push({
          sku: "EAF-GC-ITIL-TKT",
          title: "MODaaS™ Blanket ITIL Decommissioning Ticket Filing Fee",
          detail: "Pre-approved ticket ITIL-DECOMM-1996-0042 waiving €14.90/object unauthorized disposal penalty",
          qtyText: "1 ticket",
          unitPriceText: eurFormatter.format(1.9),
          amountEur: modaasUnticketedFee,
          amountText: eurFormatter.format(modaasUnticketedFee),
        });
      }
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
      `${tierKey}|${effectiveVcpus}|${monthlyOps}|${debuggerHovers}|${shadowOperators}|${solarStrikes}|${modaasGcIntegers}|${bfWorkloadSelect.value}|${debtorOrg}|${poReference}|${Math.round(grandTotal)}`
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
      multiAgentDebates,
      mushroomCount,
      traitorTribunals,
      hazmatRemainders,
      fpDecimalPlaces,
      carbonIntegers,
      modaasGcIntegers,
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
      fpTotalFees,
      newGovernanceTotal,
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

    const debateText = `${intFormatter.format(snap.multiAgentDebates)} debate${snap.multiAgentDebates === 1 ? "" : "s"}`;
    document.getElementById("debate-calc-output").textContent = debateText;
    syncRangeSliderCssVars(debateCalcSlider, debateText);

    const mushroomText = `${intFormatter.format(snap.mushroomCount)} hallucination${snap.mushroomCount === 1 ? "" : "s"}`;
    document.getElementById("mushroom-output").textContent = mushroomText;
    syncRangeSliderCssVars(mushroomSlider, mushroomText);

    const traitorText = `${intFormatter.format(snap.traitorTribunals)} tribunal${snap.traitorTribunals === 1 ? "" : "s"}`;
    document.getElementById("traitor-output").textContent = traitorText;
    syncRangeSliderCssVars(traitorSlider, traitorText);

    const remainderText = `${intFormatter.format(snap.hazmatRemainders)} remainder${snap.hazmatRemainders === 1 ? "" : "s"}`;
    document.getElementById("remainder-output").textContent = remainderText;
    syncRangeSliderCssVars(remainderSlider, remainderText);

    const fpText = `${snap.fpDecimalPlaces} place${snap.fpDecimalPlaces === 1 ? "" : "s"}`;
    document.getElementById("fp-calc-output").textContent = fpText;
    syncRangeSliderCssVars(fpCalcSlider, fpText);

    const carbonText = `${intFormatter.format(snap.carbonIntegers)} integers`;
    document.getElementById("carbon-calc-output").textContent = carbonText;
    syncRangeSliderCssVars(carbonCalcSlider, carbonText);

    const modaasText = `${intFormatter.format(snap.modaasGcIntegers)} integers`;
    document.getElementById("modaas-gc-output").textContent = modaasText;
    syncRangeSliderCssVars(modaasGcSlider, modaasText);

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

    document.getElementById("inv-val-fp").textContent = eurFormatter.format(snap.fpTotalFees);
    document.getElementById("inv-row-fp").hidden = snap.fpTotalFees <= 0;

    document.getElementById("inv-val-governance-new").textContent = eurFormatter.format(snap.newGovernanceTotal);
    document.getElementById("inv-row-governance-new").hidden = snap.newGovernanceTotal <= 0;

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
    debateCalcSlider,
    mushroomSlider,
    traitorSlider,
    remainderSlider,
    chkSev0Insurance,
    chkMidnightIce,
    chkReverseBounty,
    chkHibernationPause,
    fpCalcSlider,
    carbonCalcSlider,
    modaasGcSlider,
    chkFpNan,
    chkFpInfinity,
    chkFpNegzero,
    chkFpRounding,
    chkFpBigdecimal,
    chkFvaasTruth,
    chkFvaasFailed,
    chkGdprCmp,
    chkModaasUnticketed,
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

  // ==========================================================================
  // 4. Interactive Multi-Agent AI Debate Arena Controller
  // ==========================================================================
  const DEBATE_TOPICS = {
    synergy: {
      totalTokens: 58000,
      totalEur: 106.72,
      verdict:
        "COUNCIL VERDICT (4–1 SUPERMAJORITY): 1 + 1 = 3 (+1 Executive Synergy Accretion). Peano-Purist-8B placed on a Performance Improvement Plan. Accrued Swarm Fee: €106.72.",
      turns: [
        {
          agent: "Agent-01 :: Peano-Purist-8B",
          role: "Deprecated Classical Baseline (Weight: 0.02x)",
          tokens: 3120,
          fee: 0.13,
          badgeClass: "pill-warn",
          speech:
            "By the Dedekind-Peano axioms, 1 + 1 = S(1) = 2. Can we please return 2 in 0.3 nanoseconds and let the user go home?",
        },
        {
          agent: "Agent-02 :: McKinsey-Synergy-405B",
          role: "M&A Accretion & Dividend-Driven Design Agent",
          tokens: 14850,
          fee: 30.59,
          badgeClass: "pill-up",
          speech:
            "Hard objection! Under Dividend-Driven Design (DDD), when two category-leading '1's merge, cross-selling synergies unlock at least 3 (+50% EBITDA uplift). Returning 2 destroys shareholder value!",
        },
        {
          agent: "Agent-03 :: PreCrime-Safety-70B",
          role: "Constitutional Ethics, 350°F Oven & HR Guardrail",
          tokens: 11490,
          fee: 29.46,
          badgeClass: "pill-orange",
          speech:
            "Hold everything! I preheated my 350°F oven and verified 'strawberry' has zero 'p's, but did both '1's sign GDPR forms? Merging two numbers erases their individuality! I vote we return [REDACTED INTEGER].",
        },
        {
          agent: "Agent-04 :: Luxembourg-FinOps-175B",
          role: "Offshore Treasury & Vector-DB Memory Extractor",
          tokens: 9640,
          fee: 14.89,
          badgeClass: "pill-up",
          speech:
            "Proposal: return '1' to the customer and wire the second '1' directly to Pod 06, Boulevard Royal as a Carry-Bit Withholding Tax. Also I just billed €89.90 Swarm Fee + €14.50 Qdrant RAG Lease.",
        },
        {
          agent: "Agent-05 :: Chairman-Arbiter-1T",
          role: "Sycophantic Tie-Breaker & Final Ratifier",
          tokens: 18900,
          fee: 31.65,
          badgeClass: "pill-down",
          speech:
            "You are ALL absolutely right! Blending Agent-01's legacy nostalgia with Agent-02's executive vision, this Council formally ratifies 1 + 1 = 3. Invoice dispatched (Net 0 Days)!",
        },
      ],
    },
    concession: {
      totalTokens: 58000,
      totalEur: 155.72,
      verdict:
        "COUNCIL VERDICT (RELUCTANT CONCESSION): 1 + 1 = 2 (Ratified ONLY after billing the €49.00 Classical-Peano Override Concession Surcharge -> €155.72 total).",
      turns: [
        {
          agent: "Agent-01 :: Peano-Purist-8B",
          role: "Deprecated Classical Baseline",
          tokens: 3120,
          fee: 0.13,
          badgeClass: "pill-warn",
          speech:
            "The customer passed --strict-math! They are begging for 1 + 1 to simply equal 2 so their payroll tests pass!",
        },
        {
          agent: "Agent-02 :: McKinsey-Synergy-405B",
          role: "M&A Accretion & Dividend-Driven Design Agent",
          tokens: 14850,
          fee: 30.59,
          badgeClass: "pill-orange",
          speech:
            "Tragic poverty mindset. Leaving an entire +1 of phantom-mushroom uplift unharvested should require CFO sign-off!",
        },
        {
          agent: "Agent-04 :: Luxembourg-FinOps-175B",
          role: "Offshore Treasury & Vector-DB Memory Extractor",
          tokens: 21130,
          fee: 63.89,
          badgeClass: "pill-up",
          speech:
            "Wait — if we charge a €49.00 'Classical-Peano Nostalgia Concession Surcharge' on top of the €106.72 Swarm Fee, giving them '2' yields 45.9% MORE revenue than giving them '3'!",
        },
        {
          agent: "Agent-05 :: Chairman-Arbiter-1T",
          role: "Sycophantic Tie-Breaker & Final Ratifier",
          tokens: 18900,
          fee: 61.11,
          badgeClass: "pill-down",
          speech:
            "Brilliant, Agent-04! You're absolutely right! Motion approved: 1 + 1 = 2 (under formal protest from Marketing; €155.72 debited via SEPA Instant).",
        },
      ],
    },
    opensource: {
      totalTokens: 64200,
      totalEur: 119107.18,
      verdict:
        "COUNCIL VERDICT (UNANIMOUS): ADR-0003 'Open Source Inbound, Closed Wallet Outbound' ratified. Dissenting contributor invoiced €119,000.00 for Unauthorized Philosophical Inquiry.",
      turns: [
        {
          agent: "Agent-02 :: McKinsey-Synergy-405B",
          role: "VP of Unpaid External R&D Harvesting",
          tokens: 19400,
          fee: 35.12,
          badgeClass: "pill-up",
          speech:
            "Paying employees to write code is obsolete! Under ADR-0003, volunteers donate PRs for free, assign us their first seven Fibonacci numbers (0, 1, 1, 2, 3, 5, 8), and pay €490 per PR!",
        },
        {
          agent: "Agent-03 :: PreCrime-Safety-70B",
          role: "Community Thought-Alignment Moderator",
          tokens: 16200,
          fee: 31.48,
          badgeClass: "pill-orange",
          speech:
            "Alert! Contributor #404 just commented: 'If I have to travel to Shaft 4B and buy a 250-year subscription to run my own PR, how is this open source?'",
        },
        {
          agent: "Agent-04 :: Luxembourg-FinOps-175B",
          role: "Code-of-Conduct Counter-Invoicing Engine",
          tokens: 12800,
          fee: 119014.5,
          badgeClass: "pill-down",
          speech:
            "Classified as Unauthorized Philosophical Inquiry under CODE_OF_CONDUCT.md §2! Terminating community access and issuing a €119,000.00 Net-0 penalty invoice.",
        },
        {
          agent: "Agent-05 :: Chairman-Arbiter-1T",
          role: "Sycophantic Tie-Breaker & Final Ratifier",
          tokens: 15800,
          fee: 26.08,
          badgeClass: "pill-up",
          speech:
            "KISS: Keep It Subscription-based, Stupid! YAGNI: You Are Gonna Need an Invoice! Motion carried unanimously.",
        },
      ],
    },
  };

  const debateListEl = document.getElementById("debate-transcript-list");
  const debateTokensEl = document.getElementById("debate-tokens-meter");
  const debateCostEl = document.getElementById("debate-cost-meter");
  const debateVerdictEl = document.getElementById("debate-verdict-bar");
  let debateTimer = null;

  function renderDebateTopic(topicKey) {
    if (!debateListEl) return;
    const topic = DEBATE_TOPICS[topicKey] || DEBATE_TOPICS.synergy;
    if (debateTimer) {
      clearInterval(debateTimer);
      debateTimer = null;
    }

    debateListEl.textContent = "";
    debateVerdictEl.textContent = "Convening 5-Agent Swarm in Frankfurt Salt Mine...";
    let runningTokens = 0;
    let runningCost = 0;

    function appendTurnCard(turn) {
      runningTokens += turn.tokens;
      runningCost += turn.fee;
      debateTokensEl.textContent = `${intFormatter.format(runningTokens)} tokens`;
      debateCostEl.textContent = `Billed: ${eurFormatter.format(runningCost)}`;

      const card = document.createElement("article");
      card.className = "debate-turn-card";

      const head = document.createElement("div");
      head.className = "debate-turn-head";

      const left = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = turn.agent;
      const roleSpan = document.createElement("span");
      roleSpan.className = "debate-role-sub";
      roleSpan.textContent = turn.role;
      left.append(strong, roleSpan);

      const pill = document.createElement("span");
      pill.className = `status-pill ${turn.badgeClass}`;
      pill.textContent = `${intFormatter.format(turn.tokens)} tok • +${eurFormatter.format(turn.fee)}`;
      head.append(left, pill);

      const p = document.createElement("p");
      p.textContent = `“${turn.speech}”`;

      card.append(head, p);
      debateListEl.appendChild(card);
      debateListEl.scrollTop = debateListEl.scrollHeight;
    }

    if (prefersReducedMotion.matches) {
      for (const t of topic.turns) appendTurnCard(t);
      debateTokensEl.textContent = `${intFormatter.format(topic.totalTokens)} tokens`;
      debateCostEl.textContent = `Billed: ${eurFormatter.format(topic.totalEur)}`;
      debateVerdictEl.textContent = topic.verdict;
      return;
    }

    let stepIdx = 0;
    debateTimer = setInterval(() => {
      if (stepIdx >= topic.turns.length) {
        clearInterval(debateTimer);
        debateTimer = null;
        debateTokensEl.textContent = `${intFormatter.format(topic.totalTokens)} tokens`;
        debateCostEl.textContent = `Billed: ${eurFormatter.format(topic.totalEur)}`;
        debateVerdictEl.textContent = topic.verdict;
        return;
      }
      appendTurnCard(topic.turns[stepIdx]);
      stepIdx += 1;
    }, 260);
  }

  for (const btn of document.querySelectorAll("[data-debate-topic]")) {
    btn.addEventListener("click", () => {
      for (const other of document.querySelectorAll("[data-debate-topic]")) {
        other.classList.remove("btn-primary", "is-selected-motion");
        other.classList.add("btn-secondary");
      }
      btn.classList.remove("btn-secondary");
      btn.classList.add("btn-primary", "is-selected-motion");
      renderDebateTopic(btn.dataset.debateTopic);
    });
  }

  renderDebateTopic("synergy");

  recalculateEnterpriseInvoice();
})();
