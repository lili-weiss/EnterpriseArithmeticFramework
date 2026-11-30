package com.enterprisecorp.eaf.security;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;

public class DiamondNegativeResultComplianceHandler extends ArithmeticComplianceHandler {
    private final EnterpriseLicenseVault vault;

    public DiamondNegativeResultComplianceHandler(EnterpriseLicenseVault vault) {
        this.vault = vault;
    }

    @Override
    protected void check(String opSymbol, int left, int right) {
        if ((left < 0 || right < 0) && !vault.isDiamondActive()) {
            throw new ArithmeticException("Negative operands require Enterprise Diamond Add-On (€19,490/vCPU/mo).");
        }
        if ("-".equals(opSymbol) && (long) left - (long) right < 0 && !vault.isDiamondActive()) {
            throw new ArithmeticException("Negative numbers (" + left + " - " + right + " < 0) require Enterprise Diamond Add-On (€19,490/vCPU/mo).");
        }
    }
}
