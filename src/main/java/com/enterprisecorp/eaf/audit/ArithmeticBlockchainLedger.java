package com.enterprisecorp.eaf.audit;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import java.util.ArrayList;
import java.util.List;

public class ArithmeticBlockchainLedger {
    private final List<AuditBlock> chain = new ArrayList<>();
    private final int difficulty;
    private final EnterpriseLicenseVault vault;

    public ArithmeticBlockchainLedger(int difficulty, EnterpriseLicenseVault vault) {
        this.difficulty = difficulty;
        this.vault = vault;
        chain.add(new AuditBlock(0, "GENESIS_BLOCK_EAF_PUBLIC_V1_ESOTERIC_OMNIBUS", "SYSTEM-ROOT-CA", "0000000000000000", difficulty));
    }

    public synchronized AuditBlock appendEvent(String payload) {
        AuditBlock latest = chain.get(chain.size() - 1);
        AuditBlock newBlock = new AuditBlock(
                chain.size(),
                payload,
                vault.getLicenseFingerprint(),
                latest.getHash(),
                difficulty
        );
        chain.add(newBlock);
        return newBlock;
    }

    public boolean isChainValid() {
        for (int i = 1; i < chain.size(); i++) {
            AuditBlock current = chain.get(i);
            AuditBlock previous = chain.get(i - 1);
            if (!current.getHash().equals(current.calculateHash(current.getNonce()))) return false;
            if (!current.getPreviousHash().equals(previous.getHash())) return false;
        }
        return true;
    }

    public int getChainSize() {
        return chain.size();
    }
}
