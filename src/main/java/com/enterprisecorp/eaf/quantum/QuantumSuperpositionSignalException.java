package com.enterprisecorp.eaf.quantum;

public final class QuantumSuperpositionSignalException extends RuntimeException {
    private static final long serialVersionUID = 800_4294967296L;
    private final transient QuantumSuperpositionInteger superpositionInteger;

    public QuantumSuperpositionSignalException(QuantumSuperpositionInteger superpositionInteger) {
        super("Quantum Superposition Active", null, false, false);
        this.superpositionInteger = superpositionInteger;
    }

    public QuantumSuperpositionInteger getSuperpositionInteger() {
        return superpositionInteger;
    }
}
