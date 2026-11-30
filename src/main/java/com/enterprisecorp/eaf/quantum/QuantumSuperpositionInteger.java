package com.enterprisecorp.eaf.quantum;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import java.math.BigDecimal;
import java.security.SecureRandom;
import java.util.Objects;

public final class QuantumSuperpositionInteger {
    private static final long TOTAL_32BIT_STATES = 4_294_967_296L;
    private final CalculationExecutionContext context;
    private final FinOpsBillingLedger billing;
    private final SecureRandom quantumEntropySource = new SecureRandom();

    private volatile boolean collapsed = false;
    private Integer eigenValue = null;
    private long heisenbergTimestampJitterNanos = 0L;

    public QuantumSuperpositionInteger(CalculationExecutionContext context, FinOpsBillingLedger billing, int dividend) {
        this.context = context;
        this.billing = billing;
        context.notifyObservers("[QUANTUM-HEAP] Allocated Hilbert-Space container for (" + dividend + " / 0) holding all "
                + TOTAL_32BIT_STATES + " signed 32-bit integers in coherent superposition (|ψ⟩ = Σ α_i |i⟩).");
    }

    public boolean containsPotentialState(int candidate) {
        if (collapsed) {
            return Objects.equals(eigenValue, candidate);
        }
        return true;
    }

    public synchronized int observeFromConsole(String observerIdentity) {
        if (!collapsed) {
            context.notifyObservers("[DECOHERENCE-ALERT] Observation detected by '" + observerIdentity
                    + "'! Collapsing 4,294,967,296 simultaneous states...");

            this.heisenbergTimestampJitterNanos = Math.abs(quantumEntropySource.nextLong() % 999_999L) + 1L;
            this.eigenValue = quantumEntropySource.nextInt();
            this.collapsed = true;

            billing.recordCharge(
                    "Wavefunction Collapse Fee (Quantum Singularity)",
                    new BigDecimal("14.50"),
                    "Observed by " + observerIdentity + " -> " + eigenValue
            );

            context.notifyObservers("[WAVEFUNCTION-COLLAPSED] Eigenstate materialized as int=" + eigenValue
                    + " (Temporal Uncertainty Δt = ±" + heisenbergTimestampJitterNanos + " ns) - €14.50 billed.");
        }
        return eigenValue;
    }

    public boolean isCollapsed() { return collapsed; }
    public long getHeisenbergTimestampJitterNanos() { return heisenbergTimestampJitterNanos; }

    @Override
    public String toString() {
        return String.valueOf(observeFromConsole("Object.toString()/Debugger"));
    }
}
