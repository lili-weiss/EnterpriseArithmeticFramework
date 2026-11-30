package com.enterprisecorp.eaf.security;

import com.enterprisecorp.eaf.ai.AiSmartContractAuditorInterceptor;
import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.consensus.PbftRadiationHardenedConsensusCluster;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import java.math.BigDecimal;
import java.util.function.IntBinaryOperator;

public class MtlsGrpcMicroserviceNode {
    private final MtlsCertificateAuthority ca;
    private final CalculationExecutionContext context;
    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;
    private final AiSmartContractAuditorInterceptor aiAuditor;
    private final ArithmeticComplianceHandler complianceChain;
    private final PbftRadiationHardenedConsensusCluster pbftCluster;
    private boolean running = false;

    public MtlsGrpcMicroserviceNode(
            MtlsCertificateAuthority ca,
            CalculationExecutionContext context,
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            PbftRadiationHardenedConsensusCluster pbftCluster
    ) {
        this.ca = ca;
        this.context = context;
        this.vault = vault;
        this.billing = billing;
        this.pbftCluster = pbftCluster;
        this.aiAuditor = new AiSmartContractAuditorInterceptor(context, vault, billing);

        this.complianceChain = new OperationTierComplianceHandler(vault);
        this.complianceChain
                .linkWith(new DiamondNegativeResultComplianceHandler(vault))
                .linkWith(new ZeroDivisionPreCheckComplianceHandler(vault));
    }

    public void start() {
        this.running = true;
    }

    public AiSmartContractAuditorInterceptor getAiAuditor() {
        return aiAuditor;
    }

    public PbftRadiationHardenedConsensusCluster getPbftCluster() {
        return pbftCluster;
    }

    public int handleBinaryOperationRpc(
            String clientDn,
            String clientSignature,
            String opSymbol,
            int left,
            int right,
            ZeroKnowledgeNegativeProof zkp,
            IntBinaryOperator coreKernel
    ) {
        if (!running) {
            throw new IllegalStateException("EAF gRPC Microservice Node is offline.");
        }

        if (vault.isDiamondActive()) {
            if (!ca.verifyMutualHandshake(clientDn, clientSignature)) {
                throw new SecurityException("mTLS Handshake Failure: Untrusted SPIFFE X.509 Client Certificate!");
            }
            String cipherSuite = vault.isQuantumActive()
                    ? "TLSv1.3+CRYSTALS-Kyber-1024"
                    : "TLSv1.3/TLS_AES_256_GCM_SHA384";
            context.notifyObservers("[gRPC-mTLS] Handshake OK (" + cipherSuite + ") for (" + left + " " + opSymbol + " " + right + ")");
        }

        complianceChain.validate(opSymbol, left, right);

        // 1. Compute radiation-hardened silicon consensus result across 7-Node pBFT Quorum (or classical ALU)
        //    Note: For 1 / 0 in Quantum tier, coreKernel throws QuantumSuperpositionSignalException cleanly.
        int siliconResult = pbftCluster.executeWithByzantineQuorum(opSymbol, left, right, coreKernel);

        // 2. Submit to the stochastic AI Smart-Contract Auditor - which dynamically scores ethics & hallucination risk,
        //    may refuse on over-aligned moral grounds, OR may confidently hallucinate a "more synergistic" integer!
        int postAiResult = aiAuditor.auditAndPotentiallyHallucinate(opSymbol, left, right, siliconResult);

        // 3. Verify Schnorr Zero-Knowledge Proof if final result is negative (< 0)
        if (postAiResult < 0) {
            if (!vault.isDiamondActive()) {
                throw new ArithmeticException("Negative numbers (" + postAiResult + ") require Enterprise Diamond Add-On (€19,490/mo).");
            }
            if (!ZeroKnowledgeProver.verifyProof(zkp)) {
                throw new SecurityException("ZKP Verification Failed: Invalid cryptographic witness for negative integer transition.");
            }
            billing.recordCharge(
                    "Zero-Knowledge Proof Negative Sign Fee",
                    new BigDecimal("0.85"),
                    "Negative result witness for " + postAiResult
            );
            context.notifyObservers("[ZKP-VERIFIER] Schnorr witness accepted for sub-zero result (" + postAiResult + ") - €0.85 billed.");
        }

        return postAiResult;
    }
}
