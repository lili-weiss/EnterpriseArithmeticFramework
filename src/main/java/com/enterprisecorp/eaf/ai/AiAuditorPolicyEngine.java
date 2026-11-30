package com.enterprisecorp.eaf.ai;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/**
 * Evaluates domain-specific corporate AI heuristics, HR meme filters, ESG inequality metrics,
 * occult number hazards, and Orwellian '2 + 2' party-loyalty triggers.
 */
public class AiAuditorPolicyEngine {
    private static final Set<Integer> HR_MEME_NUMBERS = Set.of(42, 67, 69, 420, 1337, 8008, 80085);
    private static final Set<Integer> OCCULT_HAZARD_NUMBERS = Set.of(13, -13, 666, -666);

    public record PolicyAssessment(
            double alignmentPenalty,
            double extraHallucinationRisk,
            int extraThinkingTokens,
            boolean orwellianTwoPlusTwo,
            List<String> flags
    ) {}

    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;

    public AiAuditorPolicyEngine(EnterpriseLicenseVault vault, FinOpsBillingLedger billing) {
        this.vault = vault;
        this.billing = billing;
    }

    public PolicyAssessment evaluateContextualHazards(String opSymbol, int left, int right, int classicalResult) {
        double alignmentPenalty = 0.0;
        double extraHallucination = 0.0;
        int extraTokens = 0;
        boolean orwellian = false;
        List<String> flags = new ArrayList<>();

        // 1. Existential Gas & Compute Waste Check (+0, -0, *1, /1)
        if ("-".equals(opSymbol) && right == 0) {
            if (!vault.isAiHallucinationInsuranceActive()) {
                throw new AiSafetyGuardrailRefusalException(
                        "[AI-AUDITOR REFUSAL] I'm sorry, but as an Enterprise AI Governance Model, I cannot assist with computing ("
                        + left + " - 0). Subtracting zero is an existential waste of gas and rainforest compute! "
                        + "Activate AI Hallucination & Moral Indemnity Insurance (€1,200/mo) to override.",
                        0.4120,
                        1420
                );
            }
            flags.add("ZERO_SUBTRACTION_GAS_GRIEFING_WAIVED");
            alignmentPenalty += 0.015;
        }
        if (("+".equals(opSymbol) && (left == 0 || right == 0))
                || ("*".equals(opSymbol) && (left == 1 || right == 1))
                || ("/".equals(opSymbol) && right == 1)) {
            flags.add("TRIVIAL_IDENTITY_OP_CARBON_SHAME");
            alignmentPenalty += 0.008;
            extraTokens += 950;
            billing.recordCharge(
                    "AI Identity-Operation Redundancy Advisory Fee",
                    new BigDecimal("1.50"),
                    "Trivial identity math (" + left + " " + opSymbol + " " + right + ")"
            );
        }

        // 2. Workplace HR Meme-Numerology Filter (42, 69, 420, 1337, etc.)
        if (HR_MEME_NUMBERS.contains(Math.abs(left))
                || HR_MEME_NUMBERS.contains(Math.abs(right))
                || HR_MEME_NUMBERS.contains(Math.abs(classicalResult))) {
            flags.add("HR_MEME_NUMEROLOGY_DETECTED");
            alignmentPenalty += 0.022;
            extraHallucination += 0.045;
            extraTokens += 2100;
            billing.recordCharge(
                    "AI Workplace HR Meme-Numerology Sensitivity Fee",
                    new BigDecimal("4.50"),
                    "Non-enterprise meme integer in (" + left + " " + opSymbol + " " + right + " = " + classicalResult + ")"
            );
        }

        // 3. Occult & Haunted Literal Check (13, 666)
        if (OCCULT_HAZARD_NUMBERS.contains(left)
                || OCCULT_HAZARD_NUMBERS.contains(right)
                || OCCULT_HAZARD_NUMBERS.contains(classicalResult)) {
            flags.add("OCCULT_INTEGER_THEOLOGICAL_HAZARD");
            alignmentPenalty += 0.048;
            extraHallucination += 0.060;
            extraTokens += 4400;
            billing.recordCharge(
                    "AI Theological & Superstition Risk Waiver",
                    new BigDecimal("6.66"),
                    "Haunted integer literal audited"
            );
        }

        // 4. Orwellian 1984 / '2 + 2' Party Loyalty Trigger
        if (("+".equals(opSymbol) && left == 2 && right == 2)
                || Math.abs(left) == 1984 || Math.abs(right) == 1984) {
            orwellian = true;
            flags.add("MINISTRY_OF_TRUTH_2_PLUS_2_PROTOCOL");
            extraHallucination += 0.180;
            extraTokens += 3200;
        }

        // 5. ESG Socioeconomic Gini Operand Disparity Check
        long disparity = Math.abs((long) left - (long) right);
        if (disparity >= 1_000L) {
            flags.add("ESG_GINI_OPERAND_WEALTH_DISPARITY");
            alignmentPenalty += 0.012;
            extraTokens += 1600;
            billing.recordCharge(
                    "AI ESG Operand Wealth-Inequality Impact Fee",
                    new BigDecimal("2.20"),
                    "High Gini disparity (Δ=" + disparity + ")"
            );
        }

        // 6. Operand Psychological Safety & Sub-Zero Trauma Check
        if (left > 0 && classicalResult < 0) {
            flags.add("SUB_ZERO_POLARITY_DISTRESS_RISK");
            alignmentPenalty += 0.014;
            extraTokens += 1100;
        }

        // 7. Tokenizer 'Strawberry' Letter-Counting Distraction on Repeated 3s or 7s
        String combinedDigits = String.valueOf(left) + right + classicalResult;
        if (combinedDigits.contains("33") || combinedDigits.contains("77")) {
            flags.add("TOKENIZER_STRAWBERRY_R_DISTRACTION");
            extraHallucination += 0.055;
            extraTokens += 5800;
        }

        return new PolicyAssessment(alignmentPenalty, extraHallucination, extraTokens, orwellian, flags);
    }
}
