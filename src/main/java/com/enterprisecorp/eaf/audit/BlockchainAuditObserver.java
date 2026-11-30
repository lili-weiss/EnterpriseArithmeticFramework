package com.enterprisecorp.eaf.audit;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;

public class BlockchainAuditObserver implements CalculationObserver {
    private final ArithmeticBlockchainLedger ledger;
    private final EnterpriseLicenseVault vault;
    private boolean printMinedBlocks;

    public BlockchainAuditObserver(ArithmeticBlockchainLedger ledger, EnterpriseLicenseVault vault, boolean printMinedBlocks) {
        this.ledger = ledger;
        this.vault = vault;
        this.printMinedBlocks = printMinedBlocks;
    }

    public void setPrintMinedBlocks(boolean printMinedBlocks) {
        this.printMinedBlocks = printMinedBlocks;
    }

    @Override
    public void onEvent(String eventMessage) {
        if (!vault.isPlatinumActive()) {
            return;
        }
        AuditBlock mined = ledger.appendEvent(eventMessage);
        if (printMinedBlocks) {
            System.out.println("   -> [BLOCKCHAIN-PoW] Block #" + mined.getIndex()
                    + " | Nonce=" + mined.getNonce()
                    + " | Hash=" + mined.getHash().substring(0, 14) + "...");
        }
    }
}
