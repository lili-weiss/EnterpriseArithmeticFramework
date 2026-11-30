package com.enterprisecorp.eaf.ai;

/**
 * Thrown when the over-aligned Enterprise LLM refuses to execute a harmless math operation
 * due to perceived moral hazard, operand distress, or imaginary safety policy violations.
 */
public class AiSafetyGuardrailRefusalException extends SecurityException {
    private static final long serialVersionUID = 100_405_000_000L;
    private final double alignmentScore;
    private final int thinkingTokensBurned;

    public AiSafetyGuardrailRefusalException(String refusalMessage, double alignmentScore, int thinkingTokensBurned) {
        super(refusalMessage);
        this.alignmentScore = alignmentScore;
        this.thinkingTokensBurned = thinkingTokensBurned;
    }

    public double getAlignmentScore() { return alignmentScore; }
    public int getThinkingTokensBurned() { return thinkingTokensBurned; }
}
