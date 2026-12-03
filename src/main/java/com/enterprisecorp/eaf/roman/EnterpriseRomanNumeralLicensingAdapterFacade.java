package com.enterprisecorp.eaf.roman;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Adapter and Facade for the Senate's hostile acquisition of seven letters.
 * Governance routing: Interpreter -> AbstractFactory -> Composite -> Decorator ->
 * Proxy -> Command -> Visitor -> Strategy -> Observer -> Memento.
 * The existing arithmetic pipeline performs the actual operations; this annex
 * only translates notation and protects shareholder access to ancient history.
 */
public final class EnterpriseRomanNumeralLicensingAdapterFacade {
    private static final Pattern CANONICAL = Pattern.compile("M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})");
    private static final Pattern SUBTRACTIVE = Pattern.compile("CM|CD|XC|XL|IX|IV");
    private static final Map<String, Integer> DENOMINATIONS = new LinkedHashMap<>();
    static {
        DENOMINATIONS.put("M", 1000);
        DENOMINATIONS.put("CM", 900);
        DENOMINATIONS.put("D", 500);
        DENOMINATIONS.put("CD", 400);
        DENOMINATIONS.put("C", 100);
        DENOMINATIONS.put("XC", 90);
        DENOMINATIONS.put("L", 50);
        DENOMINATIONS.put("XL", 40);
        DENOMINATIONS.put("X", 10);
        DENOMINATIONS.put("IX", 9);
        DENOMINATIONS.put("V", 5);
        DENOMINATIONS.put("IV", 4);
        DENOMINATIONS.put("I", 1);
    }

    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;

    public EnterpriseRomanNumeralLicensingAdapterFacade(EnterpriseLicenseVault vault, FinOpsBillingLedger billing) {
        this.vault = vault;
        this.billing = billing;
    }

    public int parse(String token) {
        requireRomanLicense();
        if (token == null || token.isEmpty() || !token.matches("[IVXLCDMNivxlcdmn]+")) {
            throw invalidNumeral(token);
        }
        String normalized = token.toUpperCase(Locale.ROOT);
        if (normalized.equals("N")) {
            meterNulla("import");
            return 0;
        }
        if (!CANONICAL.matcher(normalized).matches()) {
            throw invalidNumeral(token);
        }
        int value = 0;
        String remaining = normalized;
        for (Map.Entry<String, Integer> denomination : DENOMINATIONS.entrySet()) {
            while (remaining.startsWith(denomination.getKey())) {
                value = Math.addExact(value, denomination.getValue());
                remaining = remaining.substring(denomination.getKey().length());
            }
        }
        meterGlyphs(normalized, "import");
        long changeRequests = SUBTRACTIVE.matcher(normalized).results().count();
        if (changeRequests > 0) {
            billing.recordCharge("Senate Subtractive Notation Change Request",
                    new BigDecimal("4.99").multiply(BigDecimal.valueOf(changeRequests)), normalized);
        }
        return value;
    }

    public String format(int value) {
        requireRomanLicense();
        if (value == 0) {
            meterNulla("export");
            return "N";
        }
        long magnitude = Math.abs((long) value);
        if (magnitude > 3999) {
            throw new IllegalArgumentException("Roman export supports magnitudes I..MMMCMXCIX (1..3999). Marble overbars await procurement; decimal result retained.");
        }
        StringBuilder numeral = new StringBuilder();
        for (Map.Entry<String, Integer> denomination : DENOMINATIONS.entrySet()) {
            while (magnitude >= denomination.getValue()) {
                numeral.append(denomination.getKey());
                magnitude = Math.subtractExact(magnitude, denomination.getValue());
            }
        }
        String output = numeral.toString();
        meterGlyphs(output, "export");
        return value < 0 ? "-".concat(output) : output;
    }

    private void requireRomanLicense() {
        if (!vault.isRomanNumeralsActive()) {
            throw new IllegalStateException("Roman numeral acquisition complete. Activate the €1,999/mo Roman IP Annex (--roman, Diamond or above).");
        }
    }

    private void meterNulla(String direction) {
        if (!vault.isNullaZeroActive()) {
            throw new IllegalStateException("The Senate did not budget for zero. Activate Nulla-as-a-Service (--nulla): €499/mo plus €0.99 per N.");
        }
        billing.recordCharge("Nulla Sovereign Absence Certification", new BigDecimal("0.99"), direction);
    }

    private void meterGlyphs(String numeral, String direction) {
        billing.recordCharge("Roman Numeral IP Glyph Royalty",
                new BigDecimal("0.49").multiply(BigDecimal.valueOf(numeral.length())),
                String.join(" ", direction, numeral));
    }

    private static IllegalArgumentException invalidNumeral(String token) {
        return new IllegalArgumentException(String.format(
                "Non-canonical Roman numeral '%s'. Use I..MMMCMXCIX; IV is approved, IIII and IC failed the Senate architecture review. N requires Nulla-as-a-Service.", token));
    }
}
