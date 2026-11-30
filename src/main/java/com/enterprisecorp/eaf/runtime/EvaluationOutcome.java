package com.enterprisecorp.eaf.runtime;

import com.enterprisecorp.eaf.quantum.QuantumSuperpositionInteger;

public final class EvaluationOutcome {
    private final Integer classicalValue;
    private final QuantumSuperpositionInteger quantumValue;

    private EvaluationOutcome(Integer classicalValue, QuantumSuperpositionInteger quantumValue) {
        this.classicalValue = classicalValue;
        this.quantumValue = quantumValue;
    }

    public static EvaluationOutcome classical(int value) {
        return new EvaluationOutcome(value, null);
    }

    public static EvaluationOutcome quantum(QuantumSuperpositionInteger qInt) {
        return new EvaluationOutcome(null, qInt);
    }

    public boolean isQuantumSuperposition() {
        return quantumValue != null;
    }

    public Integer getClassicalValue() { return classicalValue; }
    public QuantumSuperpositionInteger getQuantumValue() { return quantumValue; }
}
