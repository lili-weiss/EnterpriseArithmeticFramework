package com.enterprisecorp.eaf.audit;

import com.enterprisecorp.eaf.security.ZeroKnowledgeProver;
import java.time.Instant;

public final class AuditBlock {
    private final int index;
    private final long timestamp;
    private final String eventPayload;
    private final String licenseFingerprint;
    private final String previousHash;
    private final int nonce;
    private final String hash;

    public AuditBlock(int index, String eventPayload, String licenseFingerprint, String previousHash, int difficulty) {
        this.index = index;
        this.timestamp = Instant.now().toEpochMilli();
        this.eventPayload = eventPayload;
        this.licenseFingerprint = licenseFingerprint;
        this.previousHash = previousHash;

        String targetPrefix = "0".repeat(Math.max(0, difficulty));
        int tempNonce = 0;
        String tempHash;
        do {
            tempNonce++;
            tempHash = calculateHash(tempNonce);
        } while (!tempHash.startsWith(targetPrefix));

        this.nonce = tempNonce;
        this.hash = tempHash;
    }

    public String calculateHash(int candidateNonce) {
        String raw = index + "|" + timestamp + "|" + eventPayload + "|" + licenseFingerprint + "|" + previousHash + "|" + candidateNonce;
        return ZeroKnowledgeProver.sha256(raw);
    }

    public String getHash() { return hash; }
    public String getPreviousHash() { return previousHash; }
    public int getNonce() { return nonce; }
    public int getIndex() { return index; }
}
