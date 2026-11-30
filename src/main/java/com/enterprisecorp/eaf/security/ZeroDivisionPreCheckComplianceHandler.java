package com.enterprisecorp.eaf.security;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;

public class ZeroDivisionPreCheckComplianceHandler extends ArithmeticComplianceHandler {
    private final EnterpriseLicenseVault vault;

    public ZeroDivisionPreCheckComplianceHandler(EnterpriseLicenseVault vault) {
        this.vault = vault;
    }

    @Override
    protected void check(String opSymbol, int left, int right) {
        if ("/".equals(opSymbol) && right == 0 && !vault.isQuantumActive()) {
            throw new ArithmeticException("/ by zero (Quantum Singularity License inactive)");
        }
    }
}
