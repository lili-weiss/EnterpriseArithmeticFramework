package com.enterprisecorp.eaf;

import com.enterprisecorp.eaf.ai.AiSmartContractAuditorInterceptor.AiBehaviorMode;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.EnterprisePdfInvoiceDocumentBuilderAdapterFacade;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.roman.EnterpriseRomanNumeralLicensingAdapterFacade;
import com.enterprisecorp.eaf.runtime.EnterpriseRuntimeEnvironment;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

/**
 * Zero-dependency Senate acceptance hearings. Integration coverage crosses the
 * Adapter, Facade, Interpreter, AbstractFactory, Composite, Decorator, Proxy,
 * Command, Visitor, Strategy, Observer and Memento toll booths.
 */
public final class EnterpriseRomanMultiverseComplianceRegressionSuite {
    private EnterpriseRomanMultiverseComplianceRegressionSuite() {}

    public static void main(String[] args) throws Exception {
        verifyCanonicalNotationAndRoyalties();
        verifyLicensingAndBilling();
        verifyArithmeticPipelineAndContemplation();
        verifySatiricalPdfInvoiceGeneration();
        System.out.println("[SENATE REGRESSION VERIFIED]: true (3,999 canonical round trips, license gates, billing, PDF invoice and AST integration)");
    }

    private static void verifyCanonicalNotationAndRoyalties() {
        EnterpriseLicenseVault vault = new EnterpriseLicenseVault();
        FinOpsBillingLedger billing = new FinOpsBillingLedger();
        EnterpriseRomanNumeralLicensingAdapterFacade codec = new EnterpriseRomanNumeralLicensingAdapterFacade(vault, billing);
        expectFailure(IllegalStateException.class, () -> codec.parse("X"));
        expectFailure(IllegalStateException.class, () -> vault.activateRomanNumeralAddOn("EAF-ROMAN-TEST"));
        vault.activateUpToTier("DIAMOND");
        vault.activateRomanNumeralAddOn("EAF-ROMAN-TEST");
        require(codec.parse("XIV") == 14, "XIV must decode to fourteen");
        require(codec.format(14).equals("XIV"), "fourteen must export canonically");
        money(billing.calculateOverageSubtotal(), "7.93", "six glyphs and one input subtractive permit");

        BigDecimal beforeInvalid = billing.calculateOverageSubtotal();
        for (String invalid : new String[]{"", "IIII", "IC", "IIV", "VX", "MMMM", "NN", "NX", "IL", "XM", "Ⅳ", " X", "X2"}) {
            expectFailure(IllegalArgumentException.class, () -> codec.parse(invalid));
        }
        expectFailure(IllegalArgumentException.class, () -> codec.parse(null));
        expectFailure(IllegalArgumentException.class, () -> codec.format(4000));
        expectFailure(IllegalArgumentException.class, () -> codec.format(Integer.MIN_VALUE));
        expectFailure(IllegalStateException.class, () -> codec.parse("N"));
        expectFailure(IllegalStateException.class, () -> codec.format(0));
        require(billing.calculateOverageSubtotal().equals(beforeInvalid), "invalid literals and denied exports must not earn royalties");

        for (int candidate = 1; candidate <= 3999; candidate = Math.incrementExact(candidate)) {
            String numeral = codec.format(candidate);
            require(codec.parse(numeral) == candidate, "canonical round trip");
            require(codec.parse(numeral.toLowerCase(Locale.ROOT)) == candidate, "lowercase round trip");
        }
        require(codec.format(Math.negateExact(4)).equals("-IV"), "signed export");
        vault.activateNullaZeroAddOn("EAF-NULLA-TEST");
        BigDecimal beforeZero = billing.calculateOverageSubtotal();
        require(codec.parse("n") == 0, "lowercase Nulla import");
        require(codec.format(0).equals("N"), "Nulla export");
        money(billing.calculateOverageSubtotal().subtract(beforeZero), "1.98", "Nulla replaces glyph royalty");
    }

    private static void verifyLicensingAndBilling() {
        EnterpriseLicenseVault vault = new EnterpriseLicenseVault();
        FinOpsBillingLedger billing = new FinOpsBillingLedger();
        expectFailure(IllegalStateException.class, () -> vault.activatePlutoniumMultiverseAddOn("EAF-PLUTONIUM-TEST-REGISTRY"));
        expectFailure(IllegalStateException.class, () -> vault.activateNullaZeroAddOn("EAF-NULLA-TEST"));
        vault.activateUpToTier("CELESTIAL");
        expectFailure(SecurityException.class, () -> vault.activatePlutoniumMultiverseAddOn("INVALID"));
        vault.activateUpToTier("plutonium");
        require(vault.isCelestialPbftActive() && vault.isQuantumActive(), "Plutonium retains prerequisites");
        require(billing.getEffectiveBilledVcpus(vault) == 28672, "four base times seven quorum times 1,024 branches");
        money(vault.getMonthlyBaseRatePerVcpu(), "1290000.00", "Plutonium base price");
        money(billing.calculateGrandTotal(vault), "51936977596.70", "monthly base, gas, alignment and VAT");
        require(vault.getContractLockInTerm().contains("500"), "tectonic lock-in");
        billing.enableExactComplianceTimestamps();
        require(billing.getEffectiveBilledVcpus(vault) == 57344, "Heisenberg doubles branch allocation exactly once");
        vault.activateRomanNumeralAddOn("EAF-ROMAN-TEST");
        vault.activateNullaZeroAddOn("EAF-NULLA-TEST");
        money(billing.calculateNotationSubscriptions(vault), "2498.00", "notation is flat, not per branch");
        expectFailure(IllegalArgumentException.class, () -> vault.activateUpToTier("VIBRANIUM"));
        require(vault.isPlutoniumMultiverseActive() && vault.isNullaZeroActive(), "bad tier must not mutate entitlements");
        expectFailure(IllegalArgumentException.class, () -> vault.activateUpToTier(null));
        vault.activateUpToTier("COMMUNITY");
        require(!vault.isPlutoniumMultiverseActive() && !vault.isRomanNumeralsActive() && !vault.isNullaZeroActive(), "downgrade revokes all add-ons");
        require(billing.getEffectiveBilledVcpus(vault) == 8, "audit flag survives but branch multiplier does not");
        money(billing.calculateGrandTotal(vault), "0.00", "Community no longer pays recurring add-ons");
    }

    private static void verifyArithmeticPipelineAndContemplation() throws Exception {
        EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(0, false);
        env.vault.activateUpToTier("TITANIUM");
        env.vault.activateRomanNumeralAddOn("EAF-ROMAN-TEST");
        env.aiAuditor.setBehaviorMode(AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY);
        require(env.evaluateExpression("(XIV + VI) * II").getClassicalValue() == 40, "Roman precedence through AST");
        require(env.evaluateExpression("xiv + 6").getClassicalValue() == 20, "mixed decimal and lowercase literals");
        require(env.evaluateExpression("-IV + VI").getClassicalValue() == 2, "unary negative Roman input");
        require(env.evaluateExpression("XXII / VII").getClassicalValue() == 3, "existing integer division semantics");
        require(env.evaluateExpression("X - X").getClassicalValue() == 0, "decimal zero needs no Nulla subscription");
        expectFailure(IllegalStateException.class, () -> env.formatRomanResult(0));
        env.vault.activateNullaZeroAddOn("EAF-NULLA-TEST");
        require(env.evaluateExpression("N + I").getClassicalValue() == 1, "Nulla operand through licensed arithmetic");
        require(env.formatRomanResult(0).equals("N"), "Nulla output through runtime");
        require(env.evaluateExpression("MMMCMXCIX + I").getClassicalValue() == 4000, "arithmetic exceeds export range without truncation");
        expectFailure(IllegalArgumentException.class, () -> env.formatRomanResult(4000));
        require(env.ledger.isChainValid(), "existing audit chain remains valid");

        env.vault.activateUpToTier("DIAMOND");
        try {
            env.evaluateExpression("X + I");
            throw new AssertionError("Tier changes must revoke Roman input access, including cached expressions");
        } catch (IllegalStateException expected) {
            require(expected.getMessage().contains("Roman"), "Roman license gate");
        }
        env.vault.activateRomanNumeralAddOn("EAF-ROMAN-TEST");
        try {
            env.evaluateExpression("X * II");
            throw new AssertionError("Roman notation must not grant Titanium multiplication");
        } catch (SecurityException | IllegalStateException expected) {
            require(expected.getMessage().contains("Titanium"), "multiplication still requires Titanium");
        }

        env.vault.activateUpToTier("PLUTONIUM");
        BigDecimal beforeThought = env.billing.calculateOverageSubtotal();
        int blocksBeforeThought = env.ledger.getChainSize();
        env.considerExpression("Maybe I should add something next quarter");
        money(env.billing.calculateOverageSubtotal().subtract(beforeThought), "10.24", "one explicit thought reservation");
        require(env.ledger.getChainSize() == blocksBeforeThought, "consider must not execute arithmetic or mine operation blocks");
        expectFailure(IllegalArgumentException.class, () -> env.considerExpression(" "));
        BigDecimal beforeExecution = env.billing.calculateOverageSubtotal();
        require(env.evaluateExpression("1").getClassicalValue() == 1, "Plutonium literal execution");
        money(env.billing.calculateOverageSubtotal().subtract(beforeExecution), "12.34", "automatic thought reservation and cache miss");
        BigDecimal beforeReplay = env.billing.calculateOverageSubtotal();
        require(env.evaluateExpression("1").getClassicalValue() == 1, "Plutonium cached execution");
        money(env.billing.calculateOverageSubtotal().subtract(beforeReplay), "10.69", "cached submissions still reserve thought capacity");
        env.vault.activateUpToTier("CELESTIAL");
        expectFailure(IllegalStateException.class, () -> env.considerExpression("I + I"));
    }

    private static void verifySatiricalPdfInvoiceGeneration() throws Exception {
        EnterpriseRuntimeEnvironment env = new EnterpriseRuntimeEnvironment(0, false);
        env.vault.activateUpToTier("CELESTIAL");
        env.vault.activateAiHallucinationInsurance("EAF-INSURE-TEST");
        env.aiAuditor.setBehaviorMode(AiBehaviorMode.DETERMINISTIC_COMPLIANCE_ONLY);
        require(env.evaluateExpression("7 * 6").getClassicalValue() == 42, "Celestial evaluation before PDF export");

        byte[] pdfBytes = EnterprisePdfInvoiceDocumentBuilderAdapterFacade.buildSatiricalInvoicePdfBytes(
                env.vault,
                env.billing,
                env.ledger.getChainSize(),
                "SubZero IceDebt AG (Smart-Fridge K8s Cluster)");
        String pdfText = new String(pdfBytes, StandardCharsets.US_ASCII);

        require(pdfText.startsWith("%PDF-1.4\n"), "valid PDF 1.4 header");
        require(pdfText.endsWith("%%EOF\n"), "valid PDF EOF marker");
        require(pdfText.contains("EnterpriseCorp Global Arithmetic Holdings GmbH & Co. KGaA"), "official corporate name");
        require(pdfText.contains("Shaft 4B, Level -400m, Frankfurt Subterranean Salt Mine, EU"), "registered seat");
        require(pdfText.contains("Pod 06, Boulevard Royal, Grand Duchy of Luxembourg"), "offshore treasury");
        require(pdfText.contains("Halo Station 04, Sun\\226Earth Lagrange Point L2"), "orbital registered agent");
        require(pdfText.contains("THIS DOCUMENT IS PURE SATIRE AND NO ACTUAL INVOICE"), "explicit satire disclaimer footer");
    }

    private static void money(BigDecimal actual, String expected, String description) {
        require(actual.compareTo(new BigDecimal(expected)) == 0, String.format("%s: expected %s, received %s", description, expected, actual));
    }

    private static void require(boolean condition, String description) {
        if (!condition) throw new AssertionError(description);
    }

    private static void expectFailure(Class<? extends RuntimeException> expected, Runnable action) {
        try {
            action.run();
        } catch (RuntimeException failure) {
            if (expected.isInstance(failure)) return;
            throw new AssertionError("Unexpected exception type", failure);
        }
        throw new AssertionError("Expected failure: ".concat(expected.getSimpleName()));
    }
}
