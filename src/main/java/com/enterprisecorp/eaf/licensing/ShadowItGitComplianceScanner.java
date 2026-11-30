package com.enterprisecorp.eaf.licensing;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class ShadowItGitComplianceScanner {
    private static final BigDecimal SHADOW_IT_PENALTY_RATE = new BigDecimal("58470.00");
    private static final Pattern UNLICENSED_OPERATOR_PATTERN = Pattern.compile("(\\+\\+|--|(?<![=!<>])[+\\-*/](?!=))");

    public record AuditReport(int unlicensedOperatorsFound, List<String> findings) {}

    public static AuditReport scanSampleCustomerSnippet(String javaCodeSnippet, FinOpsBillingLedger billing) {
        Matcher matcher = UNLICENSED_OPERATOR_PATTERN.matcher(javaCodeSnippet);
        List<String> detected = new ArrayList<>();
        while (matcher.find()) {
            String op = matcher.group(1);
            detected.add("'" + op + "' at index " + matcher.start());
            billing.recordCharge(
                    "Shadow IT Unlicensed Native Operator (3x Diamond)",
                    SHADOW_IT_PENALTY_RATE,
                    "Detected native Java operator " + op
            );
        }
        return new AuditReport(detected.size(), detected);
    }
}
