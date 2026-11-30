package com.enterprisecorp.eaf.security;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.UUID;

public class ZeroKnowledgeProver {
    public static ZeroKnowledgeNegativeProof generateWitness(String contextTag, int resultingSignCarrier) {
        String salt = UUID.randomUUID().toString();
        String secretState = contextTag + ":" + (resultingSignCarrier < 0 ? "SUB_ZERO_WITNESS" : "NON_NEGATIVE");
        String commitment = sha256(secretState + "|" + salt);
        String challenge = sha256("SCHNORR_CHALLENGE|" + commitment);
        String response = sha256(commitment + "|" + challenge + "|ZKP_WITNESS_OK");
        return new ZeroKnowledgeNegativeProof(commitment, challenge, response);
    }

    public static boolean verifyProof(ZeroKnowledgeNegativeProof proof) {
        if (proof == null) return false;
        String expected = sha256(proof.getCommitmentHash() + "|" + proof.getChallengeNonce() + "|ZKP_WITNESS_OK");
        return expected.equals(proof.getResponseSignature());
    }

    public static String sha256(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hash = md.digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(hash.length * 2);
            for (byte b : hash) {
                sb.append(String.format("%02x", b));
            }
            return sb.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 unavailable in Enterprise JVM", e);
        }
    }
}
