package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;

public class DynamicTieredOperandSpecification implements OperandSpecification {
    private final EnterpriseLicenseVault vault;

    public DynamicTieredOperandSpecification(EnterpriseLicenseVault vault) {
        this.vault = vault;
    }

    @Override
    public void verifyCompliance(int candidate) {
        if (!vault.isPlatinumActive()) {
            if (candidate != 1) {
                throw new IllegalStateException("Enterprise Policy Violation [Community Edition]: Expected constant 1, got "
                        + candidate + ". Upgrade to Platinum Tier (€4,990/mo) to unlock '2', or Diamond Tier (€19,490/mo) for all integers!");
            }
            return;
        }
        if (!vault.isDiamondActive()) {
            if (candidate != 1 && candidate != 2) {
                throw new IllegalStateException("Compliance Breach [Platinum Tier]: Integer " + candidate
                        + " is not in approved EAF Governance Whitelist [1, 2]. Upgrade to Diamond Tier (€19,490/mo)!");
            }
        }
    }
}
