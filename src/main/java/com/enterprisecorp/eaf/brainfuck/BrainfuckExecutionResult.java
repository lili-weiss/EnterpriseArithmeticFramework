package com.enterprisecorp.eaf.brainfuck;

import java.math.BigDecimal;
import java.util.Arrays;

public final class BrainfuckExecutionResult {
    private final String stdoutOutput;
    private final int totalInstructionsExecuted;
    private final int plusComplianceChecks;
    private final int minusComplianceChecks;
    private final int pointerMovements;
    private final int loopBackJumps;
    private final int leasedTapeBytes;
    private final BigDecimal brainfuckDirectOverageEur;
    private final int[] firstEightCellsSnapshot;

    public BrainfuckExecutionResult(
            String stdoutOutput,
            int totalInstructionsExecuted,
            int plusComplianceChecks,
            int minusComplianceChecks,
            int pointerMovements,
            int loopBackJumps,
            int leasedTapeBytes,
            BigDecimal brainfuckDirectOverageEur,
            int[] firstEightCellsSnapshot
    ) {
        this.stdoutOutput = stdoutOutput;
        this.totalInstructionsExecuted = totalInstructionsExecuted;
        this.plusComplianceChecks = plusComplianceChecks;
        this.minusComplianceChecks = minusComplianceChecks;
        this.pointerMovements = pointerMovements;
        this.loopBackJumps = loopBackJumps;
        this.leasedTapeBytes = leasedTapeBytes;
        this.brainfuckDirectOverageEur = brainfuckDirectOverageEur;
        this.firstEightCellsSnapshot = firstEightCellsSnapshot;
    }

    public String getStdoutOutput() { return stdoutOutput; }
    public int getTotalInstructionsExecuted() { return totalInstructionsExecuted; }
    public int getPlusComplianceChecks() { return plusComplianceChecks; }
    public int getMinusComplianceChecks() { return minusComplianceChecks; }
    public int getPointerMovements() { return pointerMovements; }
    public int getLoopBackJumps() { return loopBackJumps; }
    public int getLeasedTapeBytes() { return leasedTapeBytes; }
    public BigDecimal getBrainfuckDirectOverageEur() { return brainfuckDirectOverageEur; }
    public int[] getFirstEightCellsSnapshot() { return Arrays.copyOf(firstEightCellsSnapshot, firstEightCellsSnapshot.length); }

    public void printTelemetryReport(String programTitle) {
        String escapedOut = stdoutOutput.replace("\n", "\\n").replace("\r", "\\r");
        System.out.println("┌─── [ESOTERIC TURING-TAPE EXECUTION TELEMETRY: " + programTitle + "] ───");
        System.out.println("│ Captured Stdout (DLP-Cleared) : \"" + escapedOut + "\"");
        System.out.println("│ Tape Snapshot [Cells 0..7]    : " + Arrays.toString(firstEightCellsSnapshot));
        System.out.println("│ Total Instructions Metered    : " + totalInstructionsExecuted);
        System.out.println("│   ├─ '+' Compliance Checks    : " + plusComplianceChecks + " (x €0.89 + mTLS gRPC Add)");
        System.out.println("│   ├─ '-' Governance Checks    : " + minusComplianceChecks + " (x €1.19 + mTLS gRPC Sub)");
        System.out.println("│   ├─ '<'/'>' Servo Movements  : " + pointerMovements + " (x €0.15)");
        System.out.println("│   ├─ ']' Backward Loop Jumps  : " + loopBackJumps + " (x €0.65 Carbon Tax)");
        System.out.println("│   └─ Cloud Tape RAM Leased    : " + leasedTapeBytes + " byte(s) (x €4.99 / byte)");
        System.out.println("│ Direct Brainfuck Overages     : €" + brainfuckDirectOverageEur + " (excl. 18% Alignment & 19% VAT)");
        System.out.println("└──────────────────────────────────────────────────────────────────────────");
    }
}
