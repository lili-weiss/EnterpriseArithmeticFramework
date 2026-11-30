package com.enterprisecorp.eaf.consensus;

import com.enterprisecorp.eaf.security.ZeroKnowledgeProver;
import java.util.function.IntBinaryOperator;

/**
 * Represents a single geo-distributed or orbital validator replica in the
 * N = 3f + 1 Practical Byzantine Fault-Tolerant (pBFT) Arithmetic Quorum.
 */
public final class ByzantineValidatorNode {
    public enum FaultType {
        HONEST_ECC_CLEAN,
        COSMIC_RAY_SINGLE_EVENT_UPSET,
        BYZANTINE_OFFSHORE_TRAITOR
    }

    public record SignedNodeVote(
            String nodeId,
            String locationSite,
            int proposedResult,
            FaultType faultInjected,
            int flippedBitIndex,
            String cryptographicVoteDigest
    ) {}

    private final String nodeId;
    private final String locationSite;
    private final double shieldingMetersOfLead;
    private long stakedEnterpriseCollateralEur = 5_000_000L;

    public ByzantineValidatorNode(String nodeId, String locationSite, double shieldingMetersOfLead) {
        this.nodeId = nodeId;
        this.locationSite = locationSite;
        this.shieldingMetersOfLead = shieldingMetersOfLead;
    }

    public String getNodeId() { return nodeId; }
    public String getLocationSite() { return locationSite; }
    public double getShieldingMetersOfLead() { return shieldingMetersOfLead; }
    public long getStakedEnterpriseCollateralEur() { return stakedEnterpriseCollateralEur; }

    public void slashCollateral(long slashAmountEur) {
        this.stakedEnterpriseCollateralEur = Math.max(0L, this.stakedEnterpriseCollateralEur - slashAmountEur);
    }

    public SignedNodeVote computeAndSignProposal(
            long viewNumber,
            long sequenceNumber,
            String opSymbol,
            int left,
            int right,
            IntBinaryOperator coreKernel,
            CosmicRayIonizingRadiationInjector radiationInjector
    ) {
        int honestResult = coreKernel.applyAsInt(left, right);
        CosmicRayIonizingRadiationInjector.FaultOutcome fault = radiationInjector.maybeCorruptRegister(this, honestResult);

        String votePayload = viewNumber + "|" + sequenceNumber + "|" + nodeId + "|"
                + left + opSymbol + right + "=" + fault.registerValue();
        String signature = ZeroKnowledgeProver.sha256(votePayload).substring(0, 16);

        return new SignedNodeVote(
                nodeId,
                locationSite,
                fault.registerValue(),
                fault.faultType(),
                fault.flippedBitIndex(),
                signature
        );
    }
}
