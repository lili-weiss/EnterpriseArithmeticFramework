/**
 * EnterpriseCorp (enterprisecorp.org) - Landing Page Audit Terminal & Live FinOps Estimator
 * Works alongside shared.js (100% client-side comedy/satire; zero data collected).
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
  // 2. Interactive FinOps Slider Calculator + Reverse-Discount Switch
  // ==========================================================================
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

  function recalculateEnterpriseInvoice() {
    const tierKey = tierSelect.value;
    const tier = TIER_CATALOG[tierKey] || TIER_CATALOG.CELESTIAL;
    chkRoman.disabled = ["COMMUNITY", "PLATINUM"].includes(tierKey);
    if (chkRoman.disabled) chkRoman.checked = false;
    chkNulla.disabled = !chkRoman.checked;
    if (chkNulla.disabled) chkNulla.checked = false;

    const baseVcpus = Number(vcpuSlider.value);
    const monthlyOps = Number(calcSlider.value);
    const debuggerHovers = Number(hoverSlider.value);
    const shadowOperators = Number(shadowSlider.value);
    const solarStrikes = Number(solarSlider.value);

    const heisenbergMultiplier = chkHeisenberg.checked ? 2 : 1;
    const branches = tier.multiverseBranches || 1;
    const effectiveVcpus = baseVcpus * tier.quorumNodes * heisenbergMultiplier * branches;

    const vcpuText = `${baseVcpus} base (${effectiveVcpus} billed)`;
    document.getElementById("vcpu-output").textContent = vcpuText;
    syncRangeSliderCssVars(vcpuSlider, vcpuText);

    const calcText = `${intFormatter.format(monthlyOps)} ops / mo`;
    document.getElementById("calc-output").textContent = calcText;
    syncRangeSliderCssVars(calcSlider, calcText);

    const hoverText = `${intFormatter.format(debuggerHovers)} hovers`;
    document.getElementById("hover-output").textContent = hoverText;
    syncRangeSliderCssVars(hoverSlider, hoverText);

    const shadowText = `${intFormatter.format(shadowOperators)} operator${shadowOperators === 1 ? "" : "s"}`;
    document.getElementById("shadow-output").textContent = shadowText;
    syncRangeSliderCssVars(shadowSlider, shadowText);

    const solarText = `${intFormatter.format(solarStrikes)} proton strike${solarStrikes === 1 ? "" : "s"}`;
    document.getElementById("solar-output").textContent = solarText;
    syncRangeSliderCssVars(solarSlider, solarText);

    document.getElementById("tier-lockin-badge").textContent = tier.lockInLabel;
    document.getElementById("invoice-tier-heading").textContent = tier.code;
    document.getElementById("multiverse-billing-note").textContent = branches > 1
      ? `1,024 fictional branches × 7 pBFT replicas. Each submitted calculation also reserves €10.24 of thought capacity; only one universe does the work.`
      : "Single-universe billing. Your alternate selves are currently getting away with it.";

    const baseSubscription = effectiveVcpus * tier.ratePerVcpu;
    const gasFlatRate = tier.hasGas ? 499.0 : 0.0;
    const retainers = (chkInsurance.checked ? 1200.0 : 0.0) + (chkPhysicist.checked ? 48000.0 : 0.0);
    const opUsageFees = monthlyOps * tier.perOpFee;
    const hoverFees = debuggerHovers * 14.5;
    const solarFees = solarStrikes * 49.9;
    const shadowFees = shadowOperators * 58470.0;
    const notationSubscriptions = (chkRoman.checked ? 1999 : 0) + (chkNulla.checked ? 499 : 0);
    const notationFees = chkRoman.checked ? monthlyOps * (chkNulla.checked ? 1.97 : 8.42) : 0;
    const thoughtFees = branches > 1 ? monthlyOps * branches * 0.01 : 0;

    const rawSubtotal =
      baseSubscription + gasFlatRate + retainers + opUsageFees + hoverFees + solarFees + shadowFees
      + notationSubscriptions + notationFees + thoughtFees;
    const reverseEscrowSurcharge = chkReverseAnnual.checked ? rawSubtotal * 0.15 : 0.0;
    const netVolume = rawSubtotal + reverseEscrowSurcharge;

    const alignmentFee = netVolume * 0.18;
    const taxableSubtotal = netVolume + alignmentFee;
    const statutoryVat = taxableSubtotal * 0.19;
    const grandTotal = taxableSubtotal + statutoryVat;

    // Keep shared signup modal synchronized with live calculator!
    checkoutState.tierKey = tierKey;
    checkoutState.baseMonthlyEur = grandTotal;

    const totalContractCommitment = grandTotal * tier.lockInMonths;

    document.getElementById("inv-label-base").textContent =
      `Base vCPU Subscription (${effectiveVcpus} × €${intFormatter.format(tier.ratePerVcpu)})`;
    document.getElementById("inv-val-base").textContent = eurFormatter.format(baseSubscription);
    document.getElementById("inv-val-gas").textContent = eurFormatter.format(gasFlatRate);
    document.getElementById("inv-val-retainers").textContent = eurFormatter.format(retainers);
    document.getElementById("inv-val-ops").textContent = eurFormatter.format(opUsageFees);
    document.getElementById("inv-val-hover").textContent = eurFormatter.format(hoverFees);
    document.getElementById("inv-val-solar").textContent = eurFormatter.format(solarFees);
    document.getElementById("inv-val-shadow").textContent = eurFormatter.format(shadowFees);
    document.getElementById("inv-val-notation-subscriptions").textContent = eurFormatter.format(notationSubscriptions);
    document.getElementById("inv-val-notation").textContent = eurFormatter.format(notationFees);
    document.getElementById("inv-val-thoughts").textContent = eurFormatter.format(thoughtFees);
    document.getElementById("inv-val-escrow").textContent = eurFormatter.format(reverseEscrowSurcharge);
    document.getElementById("inv-row-escrow").hidden = !chkReverseAnnual.checked;
    document.getElementById("inv-val-net").textContent = eurFormatter.format(netVolume);
    document.getElementById("inv-val-align").textContent = eurFormatter.format(alignmentFee);
    document.getElementById("inv-val-vat").textContent = eurFormatter.format(statutoryVat);
    document.getElementById("inv-val-total").textContent = eurFormatter.format(grandTotal);

    document.getElementById("inv-commitment-note").textContent =
      tier.lockInMonths > 1
        ? `Total ${tier.lockInLabel} Commitment: ${formatCompactEur(totalContractCommitment)}`
        : `Open-Core Trap Active: Wait until your developers need the number '2'!`;
  }

  checkoutState.onPresetTierSelected = (presetTierKey) => {
    tierSelect.value = presetTierKey;
    recalculateEnterpriseInvoice();
  };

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
  ]) {
    ctrl.addEventListener("input", recalculateEnterpriseInvoice);
    ctrl.addEventListener("change", recalculateEnterpriseInvoice);
  }

  recalculateEnterpriseInvoice();
})();
