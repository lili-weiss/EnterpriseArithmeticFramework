package com.enterprisecorp.eaf.brainfuck;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.ai.AiSmartContractAuditorInterceptor;
import java.math.BigDecimal;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;

/**
 * Validates Brainfuck licensing, bills for unstructured source comments, links '[' and ']'
 * jump targets, and submits every loop to the 405B AI Pre-Crime Halting-Problem Auditor.
 */
public class BrainfuckAstValidatorAndBracketLinker {
    private static final String LICENSED_BF_TOKENS = "+-<>[].,";
    private static final BigDecimal COMMENT_CHAR_HOSTING_FEE = new BigDecimal("0.12");

    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;
    private final AiSmartContractAuditorInterceptor aiAuditor;

    public BrainfuckAstValidatorAndBracketLinker(
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            AiSmartContractAuditorInterceptor aiAuditor
    ) {
        this.vault = vault;
        this.billing = billing;
        this.aiAuditor = aiAuditor;
    }

    public Map<Integer, Integer> validateAndLinkBrackets(String sourceCode) {
        if (!vault.isObsidianBrainfuckActive()) {
            throw new SecurityException(
                    "ANTI-FORK COVENANT BREACH: EnterpriseCorp acquired exclusive commercial & smart-fridge rights "
                    + "to Brainfuck in Q4 2026! Activate Obsidian Esoteric Brainfuck Pack (€79,990/vCPU/mo, 96-mo lock-in) "
                    + "before executing esoteric code."
            );
        }

        int commentChars = 0;
        Deque<Integer> openBracketStack = new ArrayDeque<>();
        Map<Integer, Integer> jumpTable = new HashMap<>();

        for (int i = 0; i < sourceCode.length(); i++) {
            char c = sourceCode.charAt(i);
            if (LICENSED_BF_TOKENS.indexOf(c) < 0) {
                if (!Character.isWhitespace(c)) {
                    commentChars++;
                }
                continue;
            }
            if (c == '[') {
                openBracketStack.push(i);
            } else if (c == ']') {
                if (openBracketStack.isEmpty()) {
                    throw new IllegalArgumentException("Brainfuck Syntax Compliance Failure: Unmatched ']' at index " + i);
                }
                int openPos = openBracketStack.pop();
                jumpTable.put(openPos, i);
                jumpTable.put(i, openPos);

                String loopSnippet = sourceCode.substring(openPos, Math.min(i + 1, openPos + 24));
                aiAuditor.auditBrainfuckLoopConstruct(openPos, i, loopSnippet);
            }
        }

        if (!openBracketStack.isEmpty()) {
            throw new IllegalArgumentException("Brainfuck Syntax Compliance Failure: Unclosed '[' at index " + openBracketStack.peek());
        }

        if (commentChars > 0) {
            billing.recordCharge(
                    "BF Unstructured Comment Character Hosting Fee",
                    COMMENT_CHAR_HOSTING_FEE.multiply(BigDecimal.valueOf(commentChars)),
                    commentChars + " non-instruction comment chars"
            );
        }

        return jumpTable;
    }
}
