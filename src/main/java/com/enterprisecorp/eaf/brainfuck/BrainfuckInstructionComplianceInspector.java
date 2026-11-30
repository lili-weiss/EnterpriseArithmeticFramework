package com.enterprisecorp.eaf.brainfuck;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;
import java.math.BigDecimal;

/**
 * Enforces runtime enterprise compliance and bills micropayments on EVERY SINGLE '+', '-',
 * '<', '>', ']', '.', and ',' executed by the Brainfuck tape interpreter.
 */
public class BrainfuckInstructionComplianceInspector {
    private static final BigDecimal PLUS_COMPLIANCE_FEE = new BigDecimal("0.89");
    private static final BigDecimal MINUS_GOVERNANCE_FEE = new BigDecimal("1.19");
    private static final BigDecimal OVERFLOW_RECLAMATION_FEE = new BigDecimal("1.95");
    private static final BigDecimal UNDERFLOW_WRAP_FEE = new BigDecimal("2.40");
    private static final BigDecimal POINTER_SERVO_FEE = new BigDecimal("0.15");
    private static final BigDecimal TAPE_CELL_LEASE_FEE = new BigDecimal("4.99");
    private static final BigDecimal BACKWARD_JUMP_CARBON_TAX = new BigDecimal("0.65");
    private static final BigDecimal STDOUT_DLP_EGRESS_FEE = new BigDecimal("1.75");
    private static final BigDecimal STDIN_SANITIZATION_FEE = new BigDecimal("1.25");

    private final FinOpsBillingLedger billing;
    private final CalculationExecutionContext context;
    private final BinaryOperationStrategy additionStrategy;
    private final BinaryOperationStrategy subtractionStrategy;

    public BrainfuckInstructionComplianceInspector(
            FinOpsBillingLedger billing,
            CalculationExecutionContext context,
            BinaryOperationStrategy additionStrategy,
            BinaryOperationStrategy subtractionStrategy
    ) {
        this.billing = billing;
        this.context = context;
        this.additionStrategy = additionStrategy;
        this.subtractionStrategy = subtractionStrategy;
    }

    /**
     * Compliance-checked '+' execution: refuses native Java '++' and routes cell + 1
     * through the full mTLS gRPC + AI Auditor Enterprise Addition Strategy!
     */
    public int executeCompliantIncrement(int tapePointer, int currentUnsignedByte, boolean verboseStepTrace) {
        billing.recordCharge(
                "BF '+' Increment Compliance Check Fee",
                PLUS_COMPLIANCE_FEE,
                "Tape[" + tapePointer + "] '+' compliance check"
        );
        if (verboseStepTrace) {
            context.notifyCriticalObservers("[BF-COMPLIANCE '+'] Verified '+' on Tape[" + tapePointer + "] (val=" + currentUnsignedByte + ") - €0.89 billed.");
        }

        int rawSum = additionStrategy.execute(currentUnsignedByte, 1);
        if (rawSum > 255) {
            billing.recordCharge(
                    "BF 8-Bit Modulo-256 Overflow Reclamation Fee",
                    OVERFLOW_RECLAMATION_FEE,
                    "Wraparound 255 -> 0 at Tape[" + tapePointer + "]"
            );
            return rawSum & 0xFF;
        }
        return rawSum;
    }

    /**
     * Compliance-checked '-' execution: routes cell - 1 through the Enterprise Subtraction Strategy
     * (including ZKP negative witness if wrapping 0 -> 255!).
     */
    public int executeCompliantDecrement(int tapePointer, int currentUnsignedByte, boolean verboseStepTrace) {
        billing.recordCharge(
                "BF '-' Decrement Governance Check Fee",
                MINUS_GOVERNANCE_FEE,
                "Tape[" + tapePointer + "] '-' governance check"
        );
        if (verboseStepTrace) {
            context.notifyCriticalObservers("[BF-COMPLIANCE '-'] Verified '-' on Tape[" + tapePointer + "] (val=" + currentUnsignedByte + ") - €1.19 billed.");
        }

        int rawDiff = subtractionStrategy.execute(currentUnsignedByte, 1);
        if (rawDiff < 0) {
            billing.recordCharge(
                    "BF Unsigned Underflow Wrap-Around Clearing (0->255)",
                    UNDERFLOW_WRAP_FEE,
                    "Unsigned byte wraparound at Tape[" + tapePointer + "]"
            );
            return rawDiff & 0xFF;
        }
        return rawDiff;
    }

    public void meterPointerServoMove(char direction, int newPointer, int tapeCapacity) {
        if (newPointer < 0) {
            throw new IndexOutOfBoundsException(
                    "Turing Tape Pointer Underflow (< 0): Negative RAM addresses require Enterprise Sub-Space Memory Lease!"
            );
        }
        if (newPointer >= tapeCapacity) {
            throw new IndexOutOfBoundsException(
                    "Turing Tape Pointer Exhausted (" + tapeCapacity + " cells): Contact Enterprise Sales for Expanded Tape SAN!"
            );
        }
        billing.recordCharge(
                "BF Tape-Head Servo Movement Surcharge (< / >)",
                POINTER_SERVO_FEE,
                "Servo move '" + direction + "' -> cell " + newPointer
        );
    }

    public void leaseTapeCellIfUnvisited(int cellIndex, boolean[] leasedCells) {
        if (!leasedCells[cellIndex]) {
            leasedCells[cellIndex] = true;
            billing.recordCharge(
                    "BF Cloud Turing-Tape Real-Estate Lease (per byte)",
                    TAPE_CELL_LEASE_FEE,
                    "Initial 1-byte RAM lease for Tape[" + cellIndex + "]"
            );
        }
    }

    public void meterBackwardLoopJump(int fromIp, int toIp) {
        billing.recordCharge(
                "BF Backward Loop Jump Carbon-Offset Tax (']')",
                BACKWARD_JUMP_CARBON_TAX,
                "Jump " + fromIp + " -> " + toIp
        );
    }

    public char inspectAndBillStdoutEgress(int unsignedByte) {
        billing.recordCharge(
                "BF Stdout DLP & Copyright Egress Inspection ('.')",
                STDOUT_DLP_EGRESS_FEE,
                "Exported ASCII byte " + unsignedByte
        );
        return (char) (unsignedByte & 0xFF);
    }

    public int sanitizeAndBillStdinIngress(int inputByte) {
        billing.recordCharge(
                "BF Zero-Trust Stdin Byte Sanitization (',')",
                STDIN_SANITIZATION_FEE,
                "Ingested byte " + inputByte
        );
        return inputByte < 0 ? 0 : (inputByte & 0xFF);
    }
}
