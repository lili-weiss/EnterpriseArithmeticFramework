package com.enterprisecorp.eaf.security;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;

public class OperationTierComplianceHandler extends ArithmeticComplianceHandler {
    private final EnterpriseLicenseVault vault;

    public OperationTierComplianceHandler(EnterpriseLicenseVault vault) {
        this.vault = vault;
    }

    @Override
    protected void check(String opSymbol, int left, int right) {
        switch (opSymbol) {
            case "+" -> { /* Base addition permitted on all tiers (subject to OperandSpecification) */ }
            case "-" -> {
                if (!vault.isPlatinumActive()) {
                    throw new IllegalStateException("Subtraction ('-') requires Enterprise Platinum License (€4,990/vCPU/mo).");
                }
            }
            case "*" -> {
                if (!vault.isTitaniumActive()) {
                    throw new IllegalStateException("Multiplication ('*') requires Enterprise Titanium Tensor Pack (€34,990/vCPU/mo).");
                }
            }
            case "/" -> {
                if (right == 0 && !vault.isQuantumActive()) {
                    throw new ArithmeticException("/ by zero - Upgrade to Enterprise Quantum Singularity Tier (€145,000/vCPU/mo) to hold all 2^32 integers in Schrödinger Superposition!");
                }
                if (right != 0 && !vault.isTitaniumActive()) {
                    throw new IllegalStateException("Classical Division ('/') requires Enterprise Titanium Tensor Pack (€34,990/vCPU/mo).");
                }
            }
            default -> throw new UnsupportedOperationException("Unrecognized Enterprise Operator: " + opSymbol);
        }
    }
}
