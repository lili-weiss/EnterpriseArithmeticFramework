package com.enterprisecorp.eaf.brainfuck;

import com.enterprisecorp.eaf.ast.AbstractMathComponentFactory;
import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.ai.AiSmartContractAuditorInterceptor;
import java.math.BigDecimal;
import java.util.Map;

/**
 * Enterprise-grade, FinOps-metered Turing-Tape Virtual Machine for Brainfuck.
 * Every '+' and '-' sign in the program undergoes individual compliance validation
 * and executes via the EAF remote mTLS gRPC arithmetic strategies.
 */
public class EnterpriseBrainfuckInterpreter {
    private static final int DEFAULT_TAPE_SIZE = 30_000;
    private static final int MAX_STEP_QUOTA = 250_000;

    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;
    private final CalculationExecutionContext context;
    private final BrainfuckAstValidatorAndBracketLinker validator;
    private final BrainfuckInstructionComplianceInspector inspector;

    public EnterpriseBrainfuckInterpreter(
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            CalculationExecutionContext context,
            AbstractMathComponentFactory mathFactory,
            AiSmartContractAuditorInterceptor aiAuditor
    ) {
        this.vault = vault;
        this.billing = billing;
        this.context = context;
        this.validator = new BrainfuckAstValidatorAndBracketLinker(vault, billing, aiAuditor);
        this.inspector = new BrainfuckInstructionComplianceInspector(
                billing,
                context,
                mathFactory.createAdditionStrategy(),
                mathFactory.createSubtractionStrategy()
        );
    }

    public BrainfuckExecutionResult execute(String sourceCode, String stdinInput, boolean verbosePerStepLogs) {
        BigDecimal overagesBefore = billing.calculateOverageSubtotal();

        // 1. Validate Obsidian Esoteric license, link '[' / ']', and run AI Pre-Crime Loop Audits
        Map<Integer, Integer> jumpTable = validator.validateAndLinkBrackets(sourceCode);

        int[] tape = new int[DEFAULT_TAPE_SIZE];
        boolean[] leasedCells = new boolean[DEFAULT_TAPE_SIZE];
        int tapePtr = 0;
        int stdinPos = 0;

        // Lease initial cell 0 immediately upon VM boot!
        inspector.leaseTapeCellIfUnvisited(0, leasedCells);

        StringBuilder stdout = new StringBuilder();
        int totalSteps = 0;
        int plusCount = 0;
        int minusCount = 0;
        int moveCount = 0;
        int loopJumpCount = 0;

        context.notifyCriticalObservers("[BF-VM] Booting Obsidian Turing-Tape VM (" + sourceCode.length() + " chars)...");

        boolean previousSuppression = context.isSuppressPerStepEvents();
        if (!verbosePerStepLogs) {
            // Suppress inner per-step console spam while still executing every gRPC & compliance check
            context.setSuppressPerStepEvents(true);
        }

        try {
            int ip = 0;
            while (ip < sourceCode.length()) {
                char instr = sourceCode.charAt(ip);
                if ("+-<>[].,".indexOf(instr) < 0) {
                    ip++;
                    continue;
                }

                totalSteps++;
                if (totalSteps > MAX_STEP_QUOTA) {
                    throw new IllegalStateException(
                            "Enterprise Compute Quota Exceeded (" + MAX_STEP_QUOTA
                            + " Brainfuck instructions)! Purchase Infinite-Loop Cloud Bursting Credits to continue."
                    );
                }

                switch (instr) {
                    case '+' -> {
                        plusCount++;
                        tape[tapePtr] = inspector.executeCompliantIncrement(tapePtr, tape[tapePtr], verbosePerStepLogs);
                    }
                    case '-' -> {
                        minusCount++;
                        tape[tapePtr] = inspector.executeCompliantDecrement(tapePtr, tape[tapePtr], verbosePerStepLogs);
                    }
                    case '>' -> {
                        moveCount++;
                        tapePtr++;
                        inspector.meterPointerServoMove('>', tapePtr, DEFAULT_TAPE_SIZE);
                        inspector.leaseTapeCellIfUnvisited(tapePtr, leasedCells);
                    }
                    case '<' -> {
                        moveCount++;
                        tapePtr--;
                        inspector.meterPointerServoMove('<', tapePtr, DEFAULT_TAPE_SIZE);
                        inspector.leaseTapeCellIfUnvisited(tapePtr, leasedCells);
                    }
                    case '[' -> {
                        if (tape[tapePtr] == 0) {
                            ip = jumpTable.get(ip);
                        }
                    }
                    case ']' -> {
                        if (tape[tapePtr] != 0) {
                            loopJumpCount++;
                            int targetIp = jumpTable.get(ip);
                            inspector.meterBackwardLoopJump(ip, targetIp);
                            ip = targetIp;
                        }
                    }
                    case '.' -> stdout.append(inspector.inspectAndBillStdoutEgress(tape[tapePtr]));
                    case ',' -> {
                        int nextByte = (stdinInput != null && stdinPos < stdinInput.length())
                                ? stdinInput.charAt(stdinPos++)
                                : 0;
                        tape[tapePtr] = inspector.sanitizeAndBillStdinIngress(nextByte);
                    }
                    default -> { /* unreachable */ }
                }
                ip++;
            }
        } finally {
            context.setSuppressPerStepEvents(previousSuppression);
        }

        int leasedCount = 0;
        for (boolean leased : leasedCells) {
            if (leased) leasedCount++;
        }

        int[] firstEight = new int[8];
        System.arraycopy(tape, 0, firstEight, 0, 8);

        BigDecimal overagesAfter = billing.calculateOverageSubtotal();
        BigDecimal bfRunCost = overagesAfter.subtract(overagesBefore);

        context.notifyCriticalObservers("[BF-VM] Completed Brainfuck execution: steps=" + totalSteps
                + ", '+'=" + plusCount + ", '-'=" + minusCount
                + ", stdout=\"" + stdout.toString().replace("\n", "\\n")
                + "\", runOverages=€" + bfRunCost);

        return new BrainfuckExecutionResult(
                stdout.toString(),
                totalSteps,
                plusCount,
                minusCount,
                moveCount,
                loopJumpCount,
                leasedCount,
                bfRunCost,
                firstEight
        );
    }
}
