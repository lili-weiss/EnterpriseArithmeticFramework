package com.enterprisecorp.eaf;

import com.enterprisecorp.eaf.ai.AiSafetyGuardrailRefusalException;
import com.enterprisecorp.eaf.ai.AiSmartContractAuditorInterceptor.AiBehaviorMode;
import com.enterprisecorp.eaf.brainfuck.BrainfuckEnterpriseCatalog;
import com.enterprisecorp.eaf.brainfuck.BrainfuckExecutionResult;
import com.enterprisecorp.eaf.floatingpoint.EnterpriseFloatingPointCarbonGovernanceCoordinator;
import com.enterprisecorp.eaf.gc.EnterpriseManagedObjectDisposalCleanerObserverFacade.EnterpriseDisposableIntegerAssetProxyDecorator;
import com.enterprisecorp.eaf.licensing.EnterprisePdfInvoiceDocumentBuilderAdapterFacade;
import com.enterprisecorp.eaf.licensing.ShadowItGitComplianceScanner;
import com.enterprisecorp.eaf.quantum.QuantumSuperpositionInteger;
import com.enterprisecorp.eaf.runtime.EnterpriseRuntimeEnvironment;
import com.enterprisecorp.eaf.runtime.EvaluationOutcome;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;

/**
 * =================================================================================================
 * ENTERPRISE ARITHMETIC FRAMEWORK (EAF) - v1.0.0-PUBLIC-ENTERPRISE-LTS
 * =================================================================================================
 * Standalone Unified Release combining:
 * - 23 Gang-of-Four Design Patterns for '+', '-', '*', '/', parentheses & unary
 * negation
 * - 8 Cumulative Enterprise Subscription Tiers (Community -> Plutonium Multiverse)
 * - Separately licensed Roman numerals and Nulla-as-a-Service zero certification
 * - Stochastic AI Smart-Contract Auditor (dynamic alignment/hallucination risk,
 * CoT token billing,
 * HR meme-number & occult-number surcharges, over-aligned moral refusals &
 * sycophantic gaslighting)
 * - Metered Brainfuck Esoteric Turing-Tape VM (per-'+' and per-'-' compliance
 * checks & RAM leases)
 * - Quantum Singularity Hilbert-Space Superposition for Division by Zero (1 /
 * 0)
 * - 7-Node (3f+1) Byzantine Fault-Tolerant Cosmic-Ray & Offshore-Traitor Quorum
 * - SHA-256 Proof-of-Work Blockchain Audit Ledger, Shadow-IT Scanner & Live
 * FinOps Invoicing
 * =================================================================================================
 */
public class EnterpriseArithmeticFrameworkApplication {

    public static void main(String[] args) throws Exception {
        List<String> argList = new ArrayList<>(Arrays.asList(args));

        if (argList.contains("--help") || argList.contains("-h")) {
            printUsage();
            return;
        }

        boolean interactive = argList.remove("--interactive") || argList.remove("-i");
        boolean bfTrace = argList.remove("--bf-trace");
        boolean solarStorm = argList.remove("--solar-storm");
        boolean aiChaos = argList.remove("--ai-chaos");
        boolean strictMath = argList.remove("--strict-math");
        boolean forceHallucination = argList.remove("--force-hallucination");
        boolean forceRefusal = argList.remove("--force-refusal");
        boolean romanNotation = argList.remove("--roman");
        boolean nullaZero = argList.remove("--nulla");
        boolean statusCanary = argList.remove("--status-canary");
        boolean fvaasShowcase = argList.remove("--fvaas");
        boolean gdprShowcase = argList.remove("--gdpr-consent");
        boolean multiAgentDebate = argList.remove("--multi-agent-debate") || argList.remove("--ai-debate");
        boolean modaasEnabled = argList.remove("--modaas");
        if (nullaZero && !romanNotation) {
            throw new IllegalArgumentException("--nulla requires --roman. Please purchase the concept before purchasing its absence.");
        }

        String requestedTier = extractFlagValue(argList, "--tier");
        String contemplation = extractFlagValue(argList, "--consider");
        String fpDecimalsArg = extractFlagValue(argList, "--fp-decimals");
        String carbonCreditsArg = extractFlagValue(argList, "--carbon-credits");
        String decommissionTicket = extractFlagValue(argList, "--decommission-ticket");
        String bfInlineCode = extractFlagValue(argList, "--brainfuck");
        if (bfInlineCode == null) {
            bfInlineCode = extractFlagValue(argList, "--bf");
        }
        String bfFilePath = extractFlagValue(argList, "--bf-file");
        String stdinData = extractFlagValue(argList, "--input");
        String invoicePdfPath = extractFlagValue(argList, "--invoice-pdf");
        String invoiceDebtor = extractFlagValue(argList, "--invoice-debtor");

        if (statusCanary) {
            System.out.println(EnterpriseFloatingPointCarbonGovernanceCoordinator.renderSatiricalStatusAndRevenueCanaryReport());
            if (argList.isEmpty() && contemplation == null && bfInlineCode == null && bfFilePath == null && !interactive
                    && !fvaasShowcase && !gdprShowcase && !multiAgentDebate && !modaasEnabled
                    && fpDecimalsArg == null && carbonCreditsArg == null) {
                return;
            }
        }

        boolean standaloneModaasDemo = modaasEnabled && argList.isEmpty() && !interactive
                && contemplation == null && bfInlineCode == null && bfFilePath == null;
        if (fvaasShowcase || gdprShowcase || multiAgentDebate || standaloneModaasDemo
                || fpDecimalsArg != null || carbonCreditsArg != null) {
            runFy27GovernanceModulesCli(
                    requestedTier,
                    strictMath,
                    fvaasShowcase,
                    gdprShowcase,
                    multiAgentDebate,
                    standaloneModaasDemo,
                    decommissionTicket,
                    fpDecimalsArg,
                    carbonCreditsArg,
                    invoicePdfPath,
                    invoiceDebtor);
            if (argList.isEmpty() && contemplation == null && bfInlineCode == null && bfFilePath == null && !interactive) {
                return;
            }
        }

        if (contemplation != null) {
            if (interactive || bfInlineCode != null || bfFilePath != null || !argList.isEmpty() || romanNotation) {
                throw new IllegalArgumentException("--consider is a standalone reservation, not an execution or notation export.");
            }
            EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(2, false);
            env.vault.activateUpToTier(requestedTier == null ? "PLUTONIUM" : requestedTier);
            env.considerExpression(contemplation);
            System.out.println("[RESULT]: Not computed. Revenue achieved without the overhead of providing a service.");
            env.billing.printItemizedEnterpriseInvoice(env.vault, env.ledger.getChainSize());
            exportInvoicePdfIfRequested(env, invoicePdfPath, invoiceDebtor);
        } else if (interactive) {
            runInteractiveRepl(requestedTier, aiChaos, strictMath, romanNotation, nullaZero);
        } else if (bfInlineCode != null || bfFilePath != null) {
            if (romanNotation) {
                throw new IllegalArgumentException("--roman applies to arithmetic expressions, not Brainfuck byte output.");
            }
            String code = bfFilePath != null ? Files.readString(Path.of(bfFilePath)) : bfInlineCode;
            runBrainfuckCli(code, stdinData, requestedTier, bfTrace, solarStorm, aiChaos, strictMath, invoicePdfPath, invoiceDebtor);
        } else if (!argList.isEmpty()) {
            String expression = String.join(" ", argList);
            runCustomExpressionCli(
                    expression, requestedTier, solarStorm, aiChaos, strictMath, forceHallucination, forceRefusal,
                    romanNotation, nullaZero, modaasEnabled, decommissionTicket, invoicePdfPath, invoiceDebtor);
        } else {
            if (romanNotation) {
                throw new IllegalArgumentException("Supply a Roman expression or use --interactive --roman.");
            }
            runFullPublicEnterpriseShowcase(invoicePdfPath, invoiceDebtor);
        }
    }

    private static String extractFlagValue(List<String> args, String flag) {
        int idx = args.indexOf(flag);
        if (idx != -1 && idx + 1 < args.size()) {
            args.remove(idx);
            return args.remove(idx);
        }
        return null;
    }

    private static void printUsage() {
        System.out.println("Enterprise Arithmetic Framework (EAF) v1.0.0-PUBLIC-ENTERPRISE-LTS");
        System.out.println("Usage:");
        System.out.println("  java ... EnterpriseArithmeticFrameworkApplication");
        System.out.println(
                "      Runs all 8 tiers, AI Auditor, Brainfuck, pBFT, Roman IP and multiverse billing.");
        System.out.println("  java ... EnterpriseArithmeticFrameworkApplication [flags] \"<math_expression>\"");
        System.out.println(
                "      Evaluates +, -, *, /, ( ), unary - with live stochastic AI ethics & hallucination risk.");
        System.out.println(
                "  java ... EnterpriseArithmeticFrameworkApplication --brainfuck \"<bf_code>\" [--input \"<in>\"] [--bf-trace]");
        System.out.println("      Executes Brainfuck on the metered Obsidian Turing-Tape VM.");
        System.out.println("  java ... EnterpriseArithmeticFrameworkApplication --interactive");
        System.out.println("      Starts the interactive Arithmetic, AI Auditor, Brainfuck, Quantum & FinOps REPL.");
        System.out.println("\nFlags:");
        System.out.println("  --tier <NAME>           COMMUNITY|PLATINUM|DIAMOND|TITANIUM|OBSIDIAN|QUANTUM|CELESTIAL|PLUTONIUM");
        System.out.println("  --roman                Buy Roman IP Annex; accept I..MMMCMXCIX and export signed Roman results (Diamond+)");
        System.out.println("  --nulla                With --roman, license N (zero). Nothing costs €499/mo plus usage.");
        System.out.println("  --consider \"<idea>\"    Reserve an unexecuted thought (€0.01 x 1,024 branches; defaults to Plutonium)");
        System.out.println(
                "  --ai-chaos              Crank LLM temperature (frequent hallucinations & safety refusals!)");
        System.out.println("  --force-hallucination   Guarantee an AI sycophantic hallucination on the next operation");
        System.out
                .println("  --force-refusal         Guarantee an over-aligned AI safety refusal on the next operation");
        System.out.println(
                "  --strict-math           Disable random LLM corruption/refusal while keeping dynamic scoring");
        System.out.println("  --solar-storm           Inject a 400 GeV cosmic-ray bit flip + offshore traitor on pBFT");
        System.out.println("  --status-canary         Print satirical System Status (0% Cancel API) & Revenue Canary");
        System.out.println("  --multi-agent-debate    Convene 5-agent LLM committee debating whether '1 + 1' equals 2");
        System.out.println("  --modaas                Bill €0.49 per real JVM Garbage-Collected integer via java.lang.ref.Cleaner");
        System.out.println("  --decommission-ticket <ID> File ITIL ticket (€1.90) waiving €14.90 unauthorized GC disposal surcharge");
        System.out.println("  --fvaas                 Run Formal Verification as a Service ('ensures result == result')");
        System.out.println("  --gdpr-consent          Run GDPR Pre-Existence Operand Consent ('2 + 3 = 5') demo");
        System.out.println("  --fp-decimals <0..17>   License IEEE-754 decimal places (€4,990/place/mo) & test 0.1+0.2");
        System.out.println("  --carbon-credits <N>    Mint Certified Carbon-Neutral Integers (€14.90/integer)");
        System.out.println("  --invoice-pdf <file>    Export satirical EnterpriseCorp PDF 1.4 invoice (explicitly marked satire)");
        System.out.println("  --invoice-debtor <org>  Customize fictional Bill-To organization name on the exported PDF");
    }

    // =============================================================================================
    // MODE 1: FULL PUBLIC ENTERPRISE SHOWCASE
    // =============================================================================================

    private static void runFullPublicEnterpriseShowcase(String invoicePdfPath, String invoiceDebtor) throws Exception {
        System.out.println("╔═══════════════════════════════════════════════════════════════════════════╗");
        System.out.println("║     ENTERPRISE ARITHMETIC FRAMEWORK (EAF) - v1.0.0-PUBLIC-RELEASE-LTS     ║");
        System.out.println("║     Stochastic AI • Quantum 1/0 • Metered Brainfuck • 7-Node Cosmic pBFT  ║");
        System.out.println("╚═══════════════════════════════════════════════════════════════════════════╝\n");

        EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(2, true);

        // 1. Community Open-Core Trap & Platinum Upgrade
        System.out.println("━━━ [STAGE 1: COMMUNITY OPEN-CORE TRAP -> PLATINUM MEMENTO SUBTRACTION] ━━━━");
        env.vault.downgradeToCommunityEdition();
        System.out.println("[COMMUNITY (1 + 1 + 1)]: " + env.evaluateViaBuilderDemo());
        try {
            env.evaluateExpression("1 + 2");
        } catch (RuntimeException expected) {
            System.out.println("[PAYWALL INTERCEPTED] " + expected.getMessage());
        }

        env.vault.activatePlatinumLicense("EAF-PLATINUM-2026-UNLIMITED-SUBTRACTION-9999");
        System.out.println("[PLATINUM ((1 + 2) - 1 - 1 via Memento)]: " + env.evaluateStatefulChainedSubtractionDemo());

        // 2. Diamond, Titanium & Stochastic AI Smart-Contract Auditor Showcase
        System.out.println("\n━━━ [STAGE 2: STOCHASTIC AI SMART-CONTRACT AUDITOR (ETHICS & HALLUCINATIONS)]");
        env.vault.activateDiamondAddOn("EAF-DIAMOND-NEGATIVE-NUMBERS-ZKP-2026-X99");
        env.vault.activateTitaniumTensorAddOn("EAF-TITANIUM-TENSOR-MUL-DIV-2026-HYPER99");

        // 2a. Demonstrate Over-Aligned Safety Guardrail Refusal (before Insurance!)
        System.out.println("\n[AI TEST A] Submitting perfectly harmless '8 * 7' to over-aligned AI Auditor...");
        env.aiAuditor.armForcedRefusal();
        try {
            env.evaluateExpression("8 * 7");
        } catch (AiSafetyGuardrailRefusalException refusal) {
            System.out.println("[CAUGHT AI SAFETY REFUSAL] " + refusal.getMessage());
        }

        // Activate AI Insurance & run HR-Meme + Occult + ESG-Inequality + Identity
        // expression!
        env.vault.activateAiHallucinationInsurance("EAF-INSURE-MORAL-MATH-1200");
        System.out.println(
                "\n[AI TEST B] Auditing HR-meme, occult & high-Gini-disparity expression '(5000 + 420) - (13 * 1)'...");
        try {
            EvaluationOutcome auditDemo = env.evaluateExpression("(5000 + 420) - (13 * 1)");
            System.out.println("[POST-AI RESULT]: " + auditDemo.getClassicalValue());
        } catch (AiSafetyGuardrailRefusalException naturalRefusal) {
            System.out.println("[SPONTANEOUS AI REFUSAL] " + naturalRefusal.getMessage());
        }

        // 2c. Demonstrate Confident Sycophantic Hallucination on '2 + 2'!
        System.out.println(
                "\n[AI TEST C] Evaluating Orwellian '2 + 2' during an LLM phantom-mushroom hallucination spike...");
        env.aiAuditor.armForcedHallucination();
        EvaluationOutcome orwellianTwoPlusTwo = env.evaluateExpression("2 + 2");
        System.out.println("[POST-AI RESULT FOR (2 + 2)]: " + orwellianTwoPlusTwo.getClassicalValue()
                + " (Classical math is deprecated; synergy achieved!)");

        // 3. Obsidian Esoteric Brainfuck Hostile Acquisition
        System.out.println("\n━━━ [STAGE 3: OBSIDIAN METERED BRAINFUCK VM ('1 + 1' ESCAPE ATTEMPT)] ━━━━━━");
        env.vault.activateObsidianBrainfuckAddOn("EAF-OBSIDIAN-BRAINFUCK-HOSTILE-TAKEOVER-2027");
        BrainfuckExecutionResult bfEscape = env.executeBrainfuck(
                BrainfuckEnterpriseCatalog.ESCAPE_CONTRACT_ONE_PLUS_ONE, "", false);
        bfEscape.printTelemetryReport("1 + 1 = 2 ('Escape Attempt')");

        // 4. Quantum Singularity Division by Zero (1 / 0)
        System.out.println("\n━━━ [STAGE 4: QUANTUM SINGULARITY HILBERT SUPERPOSITION (1 / 0)] ━━━━━━━━━━━");
        env.vault.activateQuantumSingularityAddOn("EAF-QUANTUM-SCHROEDINGER-2026-ALL-INTEGERS-INF");
        env.billing.enableExactComplianceTimestamps();

        // Temporarily set deterministic compliance on pre-subtrees of (10+5)/(3-3) so
        // 3-3 stays 0 for the 1/0 demo!
        AiBehaviorMode prevMode = env.aiAuditor.getBehaviorMode();
        env.aiAuditor.setBehaviorMode(AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY);
        EvaluationOutcome quantumOutcome = env.evaluateExpression("(10 + 5) / (3 - 3)");
        env.aiAuditor.setBehaviorMode(prevMode);

        QuantumSuperpositionInteger qInt = quantumOutcome.getQuantumValue();
        System.out.println("[QUANTUM-STATE] Coherent? " + !qInt.isCollapsed()
                + " | Simultaneously 42 & -1337? "
                + (qInt.containsPotentialState(42) && qInt.containsPotentialState(-1337)));
        int collapsed = qInt.observeFromConsole("System.out.println");
        System.out.println("[COLLAPSED EIGENVALUE FOR (10 + 5) / (3 - 3)]: " + collapsed);

        // 5. Celestial 7-Node pBFT Quorum Under Solar Superstorm
        System.out.println("\n━━━ [STAGE 5: CELESTIAL 7-NODE pBFT QUORUM & 400 GeV SOLAR SUPERSTORM] ━━━━━");
        env.vault.activateCelestialPbftAddOn("EAF-CELESTIAL-PBFT-COSMIC-RAY-SHIELD-2027-L2");
        env.pbftCluster.getRadiationInjector().armGuaranteedSolarSuperstorm();

        try {
            EvaluationOutcome cosmicOutcome = env.evaluateExpression("(7 * 6) + (100 / 4) - 25");
            System.out
                    .println("[RADIATION-HARDENED pBFT + STOCHASTIC AI RESULT]: " + cosmicOutcome.getClassicalValue());
        } catch (AiSafetyGuardrailRefusalException naturalRefusal) {
            System.out.println("[SPONTANEOUS AI REFUSAL AFTER SURVIVING SOLAR FLARE!] " + naturalRefusal.getMessage());
        }

        BrainfuckExecutionResult cosmicHello = env.executeBrainfuck(
                BrainfuckEnterpriseCatalog.CLASSIC_HELLO_WORLD, "", false);
        cosmicHello.printTelemetryReport("pBFT Radiation-Hardened 'Hello World!'");

        // 6. Ancient notation and modern monetization, now across fictional branches.
        System.out.println("\n━━━ [STAGE 6: ROMAN IP ACQUISITION & PLUTONIUM MULTIVERSE] ━━━━━━━━━━━━━━━");
        env.vault.activatePlutoniumMultiverseAddOn("EAF-PLUTONIUM-EVERETT-500-YEAR-TECTONIC");
        configureRomanAddOns(env, true, true);
        AiBehaviorMode previousRomanDemoMode = env.aiAuditor.getBehaviorMode();
        env.aiAuditor.setBehaviorMode(AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY);
        try {
            EvaluationOutcome romanOutcome = env.evaluateExpression("(XIV + VI) * II");
            System.out.println("[SENATE-CERTIFIED RESULT]: ".concat(env.formatRomanResult(romanOutcome.getClassicalValue())));
            EvaluationOutcome nullaOutcome = env.evaluateExpression("X - X");
            System.out.println("[NULLA-AS-A-SERVICE]: ".concat(env.formatRomanResult(nullaOutcome.getClassicalValue())));
            env.considerExpression("Maybe we should add I and I next quarter");
        } finally {
            env.aiAuditor.setBehaviorMode(previousRomanDemoMode);
        }

        // 7. Telemetry Summaries, True-Up Scan & Unified Invoice
        System.out.println("\n━━━ [STAGE 7: AI TELEMETRY, pBFT QUORUM HEALTH & SHADOW-IT TRUE-UP] ━━━━━━━━");
        ShadowItGitComplianceScanner.scanSampleCustomerSnippet(
                "for (int i = 0; i < 10; i++) { int total = price + tax; }",
                env.billing);
        executeModaasRealJvmGarbageCollectionDemo(env, null);
        env.aiAuditor.printAiTelemetrySummary();
        env.pbftCluster.printClusterHealthReport();
        System.out.println("[BLOCKCHAIN INTEGRITY VERIFIED]: " + env.ledger.isChainValid()
                + " | Total PoW Blocks Mined: " + env.ledger.getChainSize());

        env.billing.printItemizedEnterpriseInvoice(env.vault, env.ledger.getChainSize());
        exportInvoicePdfIfRequested(env, invoicePdfPath, invoiceDebtor);
    }

    // =============================================================================================
    // MODE 2: DIRECT BRAINFUCK CLI
    // =============================================================================================

    private static void runBrainfuckCli(
            String bfCode,
            String stdinData,
            String requestedTier,
            boolean bfTrace,
            boolean solarStorm,
            boolean aiChaos,
            boolean strictMath,
            String invoicePdfPath,
            String invoiceDebtor) throws Exception {
        EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(2, bfTrace);
        configureAiMode(env, aiChaos, strictMath, false, false);
        env.vault.activateUpToTier(requestedTier == null ? "CELESTIAL" : requestedTier);
        if (env.vault.isTitaniumActive()) {
            env.vault.activateAiHallucinationInsurance("EAF-INSURE-MORAL-MATH-1200");
        }
        if (solarStorm) {
            env.pbftCluster.getRadiationInjector().armGuaranteedSolarSuperstorm();
        }

        BrainfuckExecutionResult res = env.executeBrainfuck(bfCode, stdinData == null ? "" : stdinData, bfTrace);
        System.out.println();
        res.printTelemetryReport("Custom CLI Brainfuck Program");
        env.aiAuditor.printAiTelemetrySummary();
        env.billing.printItemizedEnterpriseInvoice(env.vault, env.ledger.getChainSize());
        exportInvoicePdfIfRequested(env, invoicePdfPath, invoiceDebtor);
    }

    // =============================================================================================
    // MODE 3: DIRECT ARITHMETIC EXPRESSION CLI
    // =============================================================================================

    private static void runCustomExpressionCli(
            String expression,
            String requestedTier,
            boolean solarStorm,
            boolean aiChaos,
            boolean strictMath,
            boolean forceHallucination,
            boolean forceRefusal,
            boolean romanNotation,
            boolean nullaZero,
            boolean modaasEnabled,
            String decommissionTicket,
            String invoicePdfPath,
            String invoiceDebtor) throws Exception {
        EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(2, true);
        env.vault.activateUpToTier(requestedTier == null ? "CELESTIAL" : requestedTier);
        configureRomanAddOns(env, romanNotation, nullaZero);
        if (env.vault.isTitaniumActive() && !forceRefusal) {
            env.vault.activateAiHallucinationInsurance("EAF-INSURE-MORAL-MATH-1200");
        }
        configureAiMode(env, aiChaos, strictMath, forceHallucination, forceRefusal);
        if (solarStorm) {
            env.pbftCluster.getRadiationInjector().armGuaranteedSolarSuperstorm();
        }
        if (modaasEnabled) {
            env.modaasCleaner.enableAutomaticAstOperandTracking();
            if (decommissionTicket != null && !decommissionTicket.isBlank()) {
                env.modaasCleaner.activateBlanketAstDecommissioningTicket(decommissionTicket);
            }
        }

        try {
            EvaluationOutcome outcome = env.evaluateExpression(expression);
            System.out.println("\n=========================================================================");
            if (outcome.isQuantumSuperposition()) {
                QuantumSuperpositionInteger q = outcome.getQuantumValue();
                int collapsed = q.observeFromConsole("CLI-StandardOutput");
                System.out.println("[COLLAPSED QUANTUM EIGENVALUE]: " + collapsed
                        + " (±" + q.getHeisenbergTimestampJitterNanos() + " ns)");
            } else {
                System.out.println("[FINAL ENTERPRISE RESULT]: " + outcome.getClassicalValue());
                printRomanResultIfLicensed(env, outcome.getClassicalValue());
            }
            System.out.println(
                    "[BLOCKCHAIN VALID]: " + env.ledger.isChainValid() + " (" + env.ledger.getChainSize() + " blocks)");
            System.out.println("=========================================================================");
        } catch (AiSafetyGuardrailRefusalException refusal) {
            System.out.println("\n=========================================================================");
            System.out.println("[AI AUDITOR REFUSED TO COMPUTE EXPRESSION]");
            System.out.println("  Reason          : " + refusal.getMessage());
            System.out.printf("  Alignment Score : %.4f (Tokens Still Billed: %d)%n",
                    refusal.getAlignmentScore(), refusal.getThinkingTokensBurned());
            System.out.println("=========================================================================");
        }

        if (modaasEnabled) {
            env.releaseCachedAstForGarbageCollection();
            if (env.vault.isTitaniumActive()) {
                int expectedSweepTargets = Math.max(1, env.modaasCleaner.snapshotAuditReport(0).currentlyLiveReachableIntegers());
                env.modaasCleaner
                        .triggerAuthorizedJvmGarbageCollectionSweep(expectedSweepTargets, 1500L)
                        .printModaasTelemetryReport();
            } else {
                System.out.println("[MODAAS-NOTICE] Explicit System.gc() sweep requires Titanium Environmental Disposal License (--tier TITANIUM+).");
                env.modaasCleaner.snapshotAuditReport(0).printModaasTelemetryReport();
            }
        }

        env.aiAuditor.printAiTelemetrySummary();
        env.billing.printItemizedEnterpriseInvoice(env.vault, env.ledger.getChainSize());
        exportInvoicePdfIfRequested(env, invoicePdfPath, invoiceDebtor);
    }

    // =============================================================================================
    // MODE 4: UNIFIED INTERACTIVE REPL
    // =============================================================================================

    private static void runInteractiveRepl(String requestedTier, boolean aiChaos, boolean strictMath,
            boolean romanNotation, boolean nullaZero) {
        EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(2, false);
        env.vault.activateUpToTier(requestedTier == null ? "CELESTIAL" : requestedTier);
        configureRomanAddOns(env, romanNotation, nullaZero);
        env.vault.activateAiHallucinationInsurance("EAF-INSURE-MORAL-MATH-1200");
        configureAiMode(env, aiChaos, strictMath, false, false);

        System.out.println("╔═══════════════════════════════════════════════════════════════════════════╗");
        System.out.println("║  EAF PUBLIC v1.0.0 INTERACTIVE ARITHMETIC, AI, BRAINFUCK & COSMIC SHELL   ║");
        System.out.println("╚═══════════════════════════════════════════════════════════════════════════╝");
        System.out.println("Commands:");
        System.out.println("  <math expression>     Evaluate +, -, *, /, ( ), unary - (stochastic AI active!)");
        System.out.println("  :ai-chaos             Crank LLM temperature (frequent hallucinations & refusals)");
        System.out.println("  :ai-normal            Default stochastic AI (~4% hallucination, ~3% refusal)");
        System.out.println("  :ai-strict            Clamp random AI corruption while keeping dynamic scoring");
        System.out.println("  :hallucinate          Force a confident AI hallucination on the next math op");
        System.out.println("  :refuse               Force an over-aligned AI safety refusal on the next op");
        System.out.println("  :ai-stats             Inspect AI Smart-Contract Auditor token & alignment stats");
        System.out.println("  :solar-storm / :quorum Arm a 400 GeV solar flare or inspect 7-node pBFT cluster");
        System.out.println("  :bf <code> / :bf-1plus1 / :bf-hello  Run metered Brainfuck programs");
        System.out.println("  :roman-on / :nulla-on  License Roman notation / zero (reset when :tier changes)");
        System.out.println("  :consider <idea>      Plutonium thought reservation; no arithmetic executed");
        System.out.println("  :status / :canary     Inspect satirical System Status (0% Cancel API) & Revenue Canary");
        System.out.println("  :debate               Convene 5-agent LLM debate over whether '1 + 1' really equals 2");
        System.out.println("  :modaas / :gc         Track real JVM GC integers (€0.49/int) & trigger Titanium System.gc() sweep");
        System.out.println("  :decommission <ID>    File ITIL ticket (€1.90) waiving €14.90 unauthorized GC disposal surcharge");
        System.out.println("  :fvaas / :gdpr-demo   Run Formal Verification ('result==result') or GDPR Consent ('2+3')");
        System.out.println("  :fp-demo / :carbon <N> Test IEEE-754 precision subscription or mint Carbon-Neutral Integers");
        System.out.println("  :invoice-pdf <file>   Export satirical EnterpriseCorp PDF invoice with explicit parody footer");
        System.out.println("  :tier <NAME> / :logs / :undo / :invoice / :ledger / :quit\n");

        try (Scanner scanner = new Scanner(System.in)) {
            while (true) {
                System.out.print("EAF [" + env.vault.getHighestActiveTierName()
                        + " | AI:" + env.aiAuditor.getBehaviorMode().name().split("_")[0]
                        + " | Due: €" + env.billing.calculateGrandTotal(env.vault) + "] > ");
                if (!scanner.hasNextLine())
                    break;
                String line = scanner.nextLine().trim();
                if (line.isEmpty())
                    continue;

                try {
                    if (line.equalsIgnoreCase(":quit") || line.equalsIgnoreCase(":exit")) {
                        System.out.println(
                                "[MSA NOTICE] Early termination incurs the remaining fictional term: ".concat(env.vault.getContractLockInTerm()));
                        env.billing.printItemizedEnterpriseInvoice(env.vault, env.ledger.getChainSize());
                        break;
                    } else if (line.equalsIgnoreCase(":ai-chaos")) {
                        env.aiAuditor.setBehaviorMode(AiBehaviorMode.CHAOS_HIGH_TEMPERATURE);
                        System.out.println("[AI-CONFIG] Mode set to CHAOS_HIGH_TEMPERATURE (T ~ 1.4, buckle up!).");
                    } else if (line.equalsIgnoreCase(":ai-normal")) {
                        env.aiAuditor.setBehaviorMode(AiBehaviorMode.AUTHENTIC_STOCHASTIC_LLM);
                        System.out.println("[AI-CONFIG] Mode set to AUTHENTIC_STOCHASTIC_LLM.");
                    } else if (line.equalsIgnoreCase(":ai-strict")) {
                        env.aiAuditor.setBehaviorMode(AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY);
                        System.out.println("[AI-CONFIG] Mode set to DETERMINISTIC_COMPLIANCE_ONLY.");
                    } else if (line.equalsIgnoreCase(":hallucinate")) {
                        env.aiAuditor.armForcedHallucination();
                        System.out.println("[AI-DEBUG] Armed guaranteed phantom-mushroom hallucination on next op!");
                    } else if (line.equalsIgnoreCase(":refuse")) {
                        env.aiAuditor.armForcedRefusal();
                        System.out.println("[AI-DEBUG] Armed guaranteed safety guardrail refusal on next op!");
                    } else if (line.equalsIgnoreCase(":ai-stats")) {
                        env.aiAuditor.printAiTelemetrySummary();
                    } else if (line.equalsIgnoreCase(":solar-storm")) {
                        env.pbftCluster.getRadiationInjector().armGuaranteedSolarSuperstorm();
                        System.out.println(
                                "[SOLAR-STORM ARMED] Next op will suffer an L2 cosmic-ray bit-flip + traitor attack!");
                    } else if (line.equalsIgnoreCase(":quorum")) {
                        env.pbftCluster.printClusterHealthReport();
                    } else if (line.toLowerCase(Locale.ROOT).startsWith(":bf ")) {
                        env.executeBrainfuck(line.substring(4).trim(), "", env.consoleLogger.isEnabled())
                                .printTelemetryReport("REPL Brainfuck Snippet");
                    } else if (line.equalsIgnoreCase(":bf-1plus1")) {
                        env.executeBrainfuck(BrainfuckEnterpriseCatalog.ESCAPE_CONTRACT_ONE_PLUS_ONE, "",
                                env.consoleLogger.isEnabled())
                                .printTelemetryReport("1 + 1 = 2 ('Escape Attempt')");
                    } else if (line.equalsIgnoreCase(":bf-hello")) {
                        env.executeBrainfuck(BrainfuckEnterpriseCatalog.CLASSIC_HELLO_WORLD, "",
                                env.consoleLogger.isEnabled())
                                .printTelemetryReport("Hello World!");
                    } else if (line.toLowerCase(Locale.ROOT).startsWith(":tier ")) {
                        env.vault.activateUpToTier(line.substring(6).trim());
                    } else if (line.equalsIgnoreCase(":roman-on")) {
                        configureRomanAddOns(env, true, false);
                    } else if (line.equalsIgnoreCase(":nulla-on")) {
                        env.vault.activateNullaZeroAddOn("EAF-NULLA-NOTHING-TO-DECLARE");
                    } else if (line.toLowerCase(Locale.ROOT).startsWith(":consider ")) {
                        env.considerExpression(line.substring(10).trim());
                    } else if (line.equalsIgnoreCase(":status") || line.equalsIgnoreCase(":canary")) {
                        System.out.println(EnterpriseFloatingPointCarbonGovernanceCoordinator.renderSatiricalStatusAndRevenueCanaryReport());
                    } else if (line.equalsIgnoreCase(":debate") || line.toLowerCase(Locale.ROOT).startsWith(":debate ")) {
                        boolean strictConcession = env.aiAuditor.getBehaviorMode() == AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY;
                        env.multiAgentDebateCouncil
                                .debateAdditionConsensus(1, 1, strictConcession)
                                .printDebateTranscript();
                    } else if (line.equalsIgnoreCase(":modaas")) {
                        env.modaasCleaner.enableAutomaticAstOperandTracking();
                        allocateSampleReplDisposableAssets(env);
                        System.out.println("[MODAAS] Real JVM Cleaner operand tracking ENABLED (€0.49/GC integer). Run ':gc' to sweep unreachable objects!");
                    } else if (line.toLowerCase(Locale.ROOT).startsWith(":decommission ")) {
                        String ticketCode = line.substring(14).trim();
                        env.modaasCleaner.activateBlanketAstDecommissioningTicket(ticketCode);
                        System.out.println("[MODAAS] Approved blanket AST decommissioning ticket registered: ".concat(ticketCode));
                    } else if (line.equalsIgnoreCase(":gc")) {
                        env.releaseCachedAstForGarbageCollection();
                        int pendingHeapTargets = Math.max(1, env.modaasCleaner.snapshotAuditReport(0).currentlyLiveReachableIntegers());
                        env.modaasCleaner
                                .triggerAuthorizedJvmGarbageCollectionSweep(pendingHeapTargets, 1500L)
                                .printModaasTelemetryReport();
                    } else if (line.equalsIgnoreCase(":fvaas")) {
                        env.formalVerification.activateMathematicalTruthSubscription();
                        int verifiedOut = env.formalVerification.verifyTautologicalEnterpriseAddition(2, 2, 1420, false);
                        System.out.println(String.format(
                                Locale.ROOT,
                                "[FVAAS Q.E.D.] EnterpriseAddition(2, 2) => %d (Proven 'ensures result == result'!)",
                                verifiedOut));
                    } else if (line.equalsIgnoreCase(":gdpr-demo")) {
                        env.consentFactory.grantInputOperandConsent(2);
                        env.consentFactory.grantInputOperandConsent(3);
                        env.consentFactory.grantPreExistenceResultConsent(5);
                        int consentedSum = env.consentFactory.executeConsentedAddition(2, 3);
                        System.out.println(String.format(
                                Locale.ROOT,
                                "[GDPR-CMP] Lawful consented result for 2 and 3 => %d",
                                consentedSum));
                    } else if (line.equalsIgnoreCase(":fp-demo")) {
                        env.floatingPointAndCarbon.activateDecimalPrecisionSubscription(2);
                        env.floatingPointAndCarbon.activatePrecisionLossInsurance();
                        String fpOut = env.floatingPointAndCarbon.evaluateLicensedIeee754Addition(0.1, 0.2);
                        System.out.println("[IEEE-754 LICENSED SUM (2 DECIMALS)]: ".concat(fpOut));
                    } else if (line.toLowerCase(Locale.ROOT).startsWith(":carbon ")) {
                        int count = Integer.parseInt(line.substring(8).trim());
                        env.floatingPointAndCarbon.purchaseCertifiedCarbonNeutralIntegers(count);
                        System.out.println(String.format(
                                Locale.ROOT,
                                "[EACC] Minted %d Certified Carbon-Neutral Integers in Shaft 4B (-400m).",
                                count));
                    } else if (line.equalsIgnoreCase(":logs")) {
                        boolean next = !env.consoleLogger.isEnabled();
                        env.consoleLogger.setEnabled(next);
                        env.blockchainObserver.setPrintMinedBlocks(next);
                        System.out
                                .println("[CONFIG] Verbose enterprise telemetry logs: " + (next ? "ENABLED" : "QUIET"));
                    } else if (line.equalsIgnoreCase(":undo")) {
                        System.out.println(
                                "[MEMENTO ROLLBACK] Restored engine state to: " + env.rollbackStatefulEngine());
                    } else if (line.equalsIgnoreCase(":invoice")) {
                        env.billing.printItemizedEnterpriseInvoice(env.vault, env.ledger.getChainSize());
                    } else if (line.toLowerCase(Locale.ROOT).startsWith(":invoice-pdf")) {
                        String targetFile = line.length() > 12 ? line.substring(12).trim() : "";
                        String resolvedPath = targetFile.isEmpty() ? "EnterpriseCorp-SATIRE-INVOICE.pdf" : targetFile;
                        exportInvoicePdfIfRequested(env, resolvedPath, null);
                    } else if (line.equalsIgnoreCase(":ledger")) {
                        System.out.println("[BLOCKCHAIN] Integrity Valid: " + env.ledger.isChainValid()
                                + " | Mined Blocks: " + env.ledger.getChainSize());
                    } else {
                        EvaluationOutcome outcome = env.evaluateExpression(line);
                        if (outcome.isQuantumSuperposition()) {
                            int collapsed = outcome.getQuantumValue().observeFromConsole("REPL-Console");
                            System.out.println("  => [COLLAPSED SUPERPOSITION]: " + collapsed);
                        } else {
                            System.out.println("  => " + outcome.getClassicalValue());
                            printRomanResultIfLicensed(env, outcome.getClassicalValue());
                        }
                    }
                } catch (Exception e) {
                    System.out.println(
                            "  [ENTERPRISE EXCEPTION] " + e.getClass().getSimpleName() + ": " + e.getMessage());
                }
            }
        }
    }

    private static void runFy27GovernanceModulesCli(
            String requestedTier,
            boolean strictMath,
            boolean fvaasShowcase,
            boolean gdprShowcase,
            boolean multiAgentDebate,
            boolean modaasShowcase,
            String decommissionTicket,
            String fpDecimalsArg,
            String carbonCreditsArg,
            String invoicePdfPath,
            String invoiceDebtor) throws Exception {
        EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(2, false);
        env.vault.activateUpToTier(requestedTier == null ? "CELESTIAL" : requestedTier);

        if (multiAgentDebate) {
            env.multiAgentDebateCouncil
                    .debateAdditionConsensus(1, 1, strictMath)
                    .printDebateTranscript();
        }

        if (modaasShowcase) {
            executeModaasRealJvmGarbageCollectionDemo(env, decommissionTicket);
        }

        if (gdprShowcase) {
            env.consentFactory.grantInputOperandConsent(2);
            env.consentFactory.grantInputOperandConsent(3);
            env.consentFactory.grantPreExistenceResultConsent(5);
            int consentedOut = env.consentFactory.executeConsentedAddition(2, 3);
            System.out.println(String.format(
                    Locale.ROOT,
                    "[GDPR-CMP] Operand 2, Operand 3 & Pre-Existent Result 5 consented -> %d",
                    consentedOut));
        }
        if (fvaasShowcase) {
            env.formalVerification.activateMathematicalTruthSubscription();
            int tautologyResult = env.formalVerification.verifyTautologicalEnterpriseAddition(2, 2, 1420, true);
            System.out.println(String.format(
                    Locale.ROOT,
                    "[FVAAS] Dafny 'ensures result == result' verified -> %d (Formally verified. Mathematically incorrect. Financially optimized.)",
                    tautologyResult));
        }
        if (fpDecimalsArg != null) {
            int licensedPlaces = Integer.parseInt(fpDecimalsArg.trim());
            env.floatingPointAndCarbon.activateDecimalPrecisionSubscription(licensedPlaces);
            env.floatingPointAndCarbon.activatePrecisionLossInsurance();
            env.floatingPointAndCarbon.activateNanAmbiguityNegotiationService();
            String truncatedSum = env.floatingPointAndCarbon.evaluateLicensedIeee754Addition(0.1, 0.2);
            String arbitratedNan = env.floatingPointAndCarbon.settleAndFormatIeee754Value(Double.NaN);
            System.out.println(String.format(
                    Locale.ROOT,
                    "[IEEE-754] 0.1 and 0.2 (%d licensed decimals) -> %s | Arbitrated NaN -> %s",
                    licensedPlaces,
                    truncatedSum,
                    arbitratedNan));
        }
        if (carbonCreditsArg != null) {
            int certCount = Integer.parseInt(carbonCreditsArg.trim());
            env.floatingPointAndCarbon.purchaseCertifiedCarbonNeutralIntegers(certCount);
            System.out.println(String.format(
                    Locale.ROOT,
                    "[CARBON-CREDITS] Classification(1+1)=%s | Minted %d Certified Carbon-Neutral Integers",
                    env.floatingPointAndCarbon.classifyOperationCarbonFootprint("1+1"),
                    certCount));
        }

        env.billing.printItemizedEnterpriseInvoice(env.vault, env.ledger.getChainSize());
        exportInvoicePdfIfRequested(env, invoicePdfPath, invoiceDebtor);
    }

    private static void allocateSampleReplDisposableAssets(EnterpriseRuntimeEnvironment env) {
        EnterpriseDisposableIntegerAssetProxyDecorator approvedAsset =
                env.modaasCleaner.allocateManagedIntegerAsset(1996, "ApprovedSunMicrosystemsDocket");
        env.modaasCleaner.approveDecommissioningTicket(approvedAsset, "ITIL-DECOMM-1996-0042");
        env.modaasCleaner.allocateManagedIntegerAsset(404, "UnapprovedOrphanLoopCounter");
    }

    private static void allocateEphemeralModaasShowcaseObjects(
            EnterpriseRuntimeEnvironment env,
            String customDecommissionTicket) throws Exception {
        String ticketOne = (customDecommissionTicket != null && !customDecommissionTicket.isBlank())
                ? customDecommissionTicket.trim()
                : "ITIL-DECOMM-1996-0001";
        EnterpriseDisposableIntegerAssetProxyDecorator ticketedAssetOne =
                env.modaasCleaner.allocateManagedIntegerAsset(1996, "SunMicrosystemsComplaintExhibitA");
        env.modaasCleaner.approveDecommissioningTicket(ticketedAssetOne, ticketOne);

        EnterpriseDisposableIntegerAssetProxyDecorator ticketedAssetTwo =
                env.modaasCleaner.allocateManagedIntegerAsset(42, "QuarterlySynergyAccumulator");
        env.modaasCleaner.approveDecommissioningTicket(ticketedAssetTwo, "ITIL-DECOMM-1996-0002");

        AiBehaviorMode savedMode = env.aiAuditor.getBehaviorMode();
        env.aiAuditor.setBehaviorMode(AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY);
        env.modaasCleaner.enableAutomaticAstOperandTracking();
        if (customDecommissionTicket != null && !customDecommissionTicket.isBlank()) {
            env.modaasCleaner.activateBlanketAstDecommissioningTicket(customDecommissionTicket.trim());
        }
        try {
            env.evaluateExpression("10 + 20");
        } finally {
            env.releaseCachedAstForGarbageCollection();
            env.modaasCleaner.clearBlanketAstDecommissioningTicket();
            env.modaasCleaner.disableAutomaticAstOperandTracking();
            env.aiAuditor.setBehaviorMode(savedMode);
        }
    }

    private static void executeModaasRealJvmGarbageCollectionDemo(
            EnterpriseRuntimeEnvironment env,
            String customDecommissionTicket) throws Exception {
        allocateEphemeralModaasShowcaseObjects(env, customDecommissionTicket);
        if (env.vault.isTitaniumActive()) {
            env.modaasCleaner
                    .triggerAuthorizedJvmGarbageCollectionSweep(4, 1500L)
                    .printModaasTelemetryReport();
        } else {
            System.out.println("[MODAAS-NOTICE] Explicit System.gc() requires Titanium Environmental Disposal License (--tier TITANIUM+).");
            env.modaasCleaner.snapshotAuditReport(0).printModaasTelemetryReport();
        }
    }

    private static void exportInvoicePdfIfRequested(
            EnterpriseRuntimeEnvironment env,
            String invoicePdfPath,
            String invoiceDebtor) throws Exception {
        if (invoicePdfPath == null || invoicePdfPath.isBlank()) {
            return;
        }
        Path written = EnterprisePdfInvoiceDocumentBuilderAdapterFacade.writeSatiricalInvoicePdf(
                Path.of(invoicePdfPath.trim()),
                env.vault,
                env.billing,
                env.ledger.getChainSize(),
                invoiceDebtor);
        System.out.println("[SATIRICAL PDF INVOICE GENERATED]: ".concat(written.toAbsolutePath().toString())
                .concat(" (100% fictional parody - explicit satire footer embedded - €0.00 owed)"));
    }

    private static void configureRomanAddOns(EnterpriseRuntimeEnvironment env, boolean romanNotation, boolean nullaZero) {
        if (romanNotation) {
            env.vault.activateRomanNumeralAddOn("EAF-ROMAN-SENATE-HOSTILE-ACQUISITION");
        }
        if (nullaZero) {
            env.vault.activateNullaZeroAddOn("EAF-NULLA-NOTHING-TO-DECLARE");
        }
    }

    private static void printRomanResultIfLicensed(EnterpriseRuntimeEnvironment env, int value) {
        if (!env.vault.isRomanNumeralsActive()) return;
        try {
            System.out.println("[ROMAN ENTERPRISE RESULT]: ".concat(env.formatRomanResult(value)));
        } catch (IllegalArgumentException | IllegalStateException deniedExport) {
            System.out.println("[ROMAN EXPORT DENIED]: ".concat(deniedExport.getMessage()));
        }
    }

    private static void configureAiMode(
            EnterpriseRuntimeEnvironment env,
            boolean aiChaos,
            boolean strictMath,
            boolean forceHallucination,
            boolean forceRefusal) {
        if (aiChaos) {
            env.aiAuditor.setBehaviorMode(AiBehaviorMode.CHAOS_HIGH_TEMPERATURE);
        } else if (strictMath) {
            env.aiAuditor.setBehaviorMode(AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY);
        } else {
            env.aiAuditor.setBehaviorMode(AiBehaviorMode.AUTHENTIC_STOCHASTIC_LLM);
        }
        if (forceHallucination) {
            env.aiAuditor.armForcedHallucination();
        }
        if (forceRefusal) {
            env.aiAuditor.armForcedRefusal();
        }
    }
}
