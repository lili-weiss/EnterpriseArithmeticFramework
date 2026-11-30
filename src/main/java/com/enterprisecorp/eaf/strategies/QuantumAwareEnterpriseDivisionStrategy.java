package com.enterprisecorp.eaf.strategies;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.quantum.QuantumSuperpositionInteger;
import com.enterprisecorp.eaf.quantum.QuantumSuperpositionSignalException;
import com.enterprisecorp.eaf.security.MtlsGrpcClientStub;
import java.math.BigDecimal;

public class QuantumAwareEnterpriseDivisionStrategy implements BinaryOperationStrategy {
    private final CalculationExecutionContext context;
    private final EnterpriseLicenseVault vault;
    private final MtlsGrpcClientStub grpcClient;
    private final FinOpsBillingLedger billing;

    public QuantumAwareEnterpriseDivisionStrategy(
            CalculationExecutionContext context,
            EnterpriseLicenseVault vault,
            MtlsGrpcClientStub grpcClient,
            FinOpsBillingLedger billing
    ) {
        this.context = context;
        this.vault = vault;
        this.grpcClient = grpcClient;
        this.billing = billing;
    }

    @Override
    public String symbol() { return "/"; }

    @Override
    public int execute(int a, int b) {
        if (a < 0 && b < 0) {
            billing.recordCharge(
                    "Sign-Flip Clearing Flat-Rate (- / - -> +)",
                    new BigDecimal("0.30"),
                    "Quotient double-negative inversion (" + a + " / " + b + ")"
            );
        }

        context.notifyObservers("[QUANTUM-ALU] Evaluating division request: " + a + " / " + b);
        int quotient = grpcClient.executeRemoteOperation("/", a, b, (dividend, divisor) -> {
            if (divisor == 0) {
                if (!vault.isQuantumActive()) {
                    throw new ArithmeticException("/ by zero (Upgrade to Quantum Singularity Tier)");
                }
                context.notifyObservers("[SINGULARITY-INTERCEPTED] Classical '/ by zero' averted! Engaging Schrödinger Superposition...");
                QuantumSuperpositionInteger superposition = new QuantumSuperpositionInteger(context, billing, dividend);
                throw new QuantumSuperpositionSignalException(superposition);
            }
            if (dividend == Integer.MIN_VALUE && divisor == -1) {
                throw new ArithmeticException("2's complement integer overflow on Integer.MIN_VALUE / -1");
            }
            return dividend / divisor;
        });

        if (b != 0 && (a % b) != 0) {
            int remainder = a % b;
            billing.recordCharge(
                    "EU Hazardous Remainder Disposal Fee (a % b != 0)",
                    new BigDecimal("3.75"),
                    "Discarded remainder " + remainder + " from " + a + " / " + b
            );
            context.notifyObservers("[REMAINDER-INCINERATOR] Safely disposed truncated remainder (" + remainder + ") per EU Directive 2026/DIV-REM - €3.75 billed.");
        }
        return quotient;
    }
}
