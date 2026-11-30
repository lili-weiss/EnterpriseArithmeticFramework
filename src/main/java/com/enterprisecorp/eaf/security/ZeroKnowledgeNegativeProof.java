package com.enterprisecorp.eaf.security;

public final class ZeroKnowledgeNegativeProof {
    private final String commitmentHash;
    private final String challengeNonce;
    private final String responseSignature;

    public ZeroKnowledgeNegativeProof(String commitmentHash, String challengeNonce, String responseSignature) {
        this.commitmentHash = commitmentHash;
        this.challengeNonce = challengeNonce;
        this.responseSignature = responseSignature;
    }

    public String getCommitmentHash() { return commitmentHash; }
    public String getChallengeNonce() { return challengeNonce; }
    public String getResponseSignature() { return responseSignature; }
}
