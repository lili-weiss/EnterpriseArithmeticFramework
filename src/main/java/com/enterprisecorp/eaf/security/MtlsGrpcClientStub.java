package com.enterprisecorp.eaf.security;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import java.util.function.IntBinaryOperator;

public class MtlsGrpcClientStub {
    private final MtlsCertificateAuthority ca;
    private final MtlsGrpcMicroserviceNode serverNode;
    private final EnterpriseLicenseVault vault;
    private final String clientDn;
    private final String clientSignature;
    private String verifiedServerDn = "UNVERIFIED-HTTP-1.0-COMMUNITY";

    public MtlsGrpcClientStub(MtlsCertificateAuthority ca, MtlsGrpcMicroserviceNode serverNode, EnterpriseLicenseVault vault) {
        this.ca = ca;
        this.serverNode = serverNode;
        this.vault = vault;
        this.clientDn = ca.getClientCertificateDn();
        this.clientSignature = ca.signClientIdentity(clientDn);
    }

    public int executeRemoteOperation(String opSymbol, int left, int right, IntBinaryOperator coreKernel) {
        this.verifiedServerDn = vault.isDiamondActive()
                ? ca.getServerCertificateDn(vault.isQuantumActive())
                : "HTTP/1.0-PLAINTEXT-COMMUNITY-LOOPBACK";

        ZeroKnowledgeNegativeProof zkp = null;
        if (vault.isDiamondActive()) {
            zkp = ZeroKnowledgeProver.generateWitness("OP_" + opSymbol, -1);
        }

        return serverNode.handleBinaryOperationRpc(clientDn, clientSignature, opSymbol, left, right, zkp, coreKernel);
    }

    public String getVerifiedServerDn() {
        return verifiedServerDn;
    }
}
