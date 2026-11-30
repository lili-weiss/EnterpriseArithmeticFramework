package com.enterprisecorp.eaf.security;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

public final class MtlsCertificateAuthority {
    private final String caFingerprint = UUID.randomUUID().toString();
    private final Map<String, String> issuedClientCerts = new HashMap<>();

    public MtlsCertificateAuthority() {
        String defaultClientDn = getClientCertificateDn();
        issuedClientCerts.put(defaultClientDn, sha256Sign("SPIFFE_CLIENT_X509"));
    }

    public String getServerCertificateDn(boolean postQuantumKyber) {
        return postQuantumKyber
                ? "CN=eaf-public-v1-kyber1024-node.eu-central-1.internal,OU=EsotericSingularityMath,O=EnterpriseCorp"
                : "CN=eaf-diamond-grpc-server.eu-central-1.internal,OU=SubZeroArithmetic,O=EnterpriseCorp";
    }

    public String getClientCertificateDn() {
        return "spiffe://cluster.local/ns/mission-critical-arithmetic/sa/eaf-public-v1-omnibus-client";
    }

    public boolean verifyMutualHandshake(String clientDn, String clientSignature) {
        return issuedClientCerts.containsKey(clientDn) && issuedClientCerts.get(clientDn).equals(clientSignature);
    }

    public String signClientIdentity(String clientDn) {
        return sha256Sign("SPIFFE_CLIENT_X509");
    }

    private String sha256Sign(String role) {
        return ZeroKnowledgeProver.sha256(caFingerprint + "|" + role);
    }
}
