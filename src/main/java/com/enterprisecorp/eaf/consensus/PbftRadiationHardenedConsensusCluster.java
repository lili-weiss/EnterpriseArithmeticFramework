package com.enterprisecorp.eaf.consensus;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.quantum.QuantumSuperpositionSignalException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.IntBinaryOperator;

/**
 * 7-Node (N = 3f + 1, f = 2) Practical Byzantine Fault-Tolerant (pBFT) Consensus Cluster.
 * Guarantees 100% mathematical accuracy even when two data centers are simultaneously hit by
 * Carringon-class solar flares and/or insider embezzlement!
 */
public class PbftRadiationHardenedConsensusCluster {
    private static final BigDecimal PBFT_QUORUM_ROUND_FEE = new BigDecimal("3.40");
    private static final BigDecimal COSMIC_RAY_ECC_SCRUBBING_SURCHARGE = new BigDecimal("49.90");
    private static final BigDecimal BYZANTINE_SLASHING_TRIBUNAL_FEE = new BigDecimal("29.00");

    private final List<ByzantineValidatorNode> validatorNodes;
    private final CosmicRayIonizingRadiationInjector radiationInjector;
    private final CalculationExecutionContext context;
    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;

    private long currentViewNumber = 1L;
    private long sequenceCounter = 0L;
    private int totalRoundsExecuted = 0;
    private int totalBitFlipsMitigated = 0;
    private int totalTraitorsSlashed = 0;

    public PbftRadiationHardenedConsensusCluster(
            CalculationExecutionContext context,
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing
    ) {
        this.context = context;
        this.vault = vault;
        this.billing = billing;
        this.radiationInjector = new CosmicRayIonizingRadiationInjector();
        this.validatorNodes = List.of(
                new ByzantineValidatorNode("NODE-01-FRANKFURT-SALT-MINE", "eu-central-1a (-400m underground)", 40.0),
                new ByzantineValidatorNode("NODE-02-ZURICH-ALPS-VAULT", "ch-zurich-granite-bunker", 120.0),
                new ByzantineValidatorNode("NODE-03-SVALBARD-PERMAFROST", "no-arctic-seed-vault", 25.0),
                new ByzantineValidatorNode("NODE-04-LAGRANGE-L2-ORBITAL", "deep-space-L2-halo-orbit (UNSHIELDED!)", 0.0),
                new ByzantineValidatorNode("NODE-05-CHEYENNE-MOUNTAIN", "us-norad-faraday-cavern", 600.0),
                new ByzantineValidatorNode("NODE-06-LUXEMBOURG-TAX-POD", "lu-offshore-trust-zone", 5.0),
                new ByzantineValidatorNode("NODE-07-MARIANA-TRENCH-SUBSEA", "pacific-abyssal-10900m", 10900.0)
        );
    }

    public CosmicRayIonizingRadiationInjector getRadiationInjector() {
        return radiationInjector;
    }

    public int getTotalRoundsExecuted() { return totalRoundsExecuted; }
    public int getTotalBitFlipsMitigated() { return totalBitFlipsMitigated; }
    public int getTotalTraitorsSlashed() { return totalTraitorsSlashed; }

    public int executeWithByzantineQuorum(
            String opSymbol,
            int left,
            int right,
            IntBinaryOperator coreKernel
    ) {
        // Without Celestial pBFT Tier, run on a single unshielded consumer vCPU (vulnerable to cosmic rays!)
        if (!vault.isCelestialPbftActive()) {
            return coreKernel.applyAsInt(left, right);
        }

        // Quantum Division by Zero (1 / 0) cannot be cloned across 7 nodes per Wootters-Zurek No-Cloning Theorem!
        if ("/".equals(opSymbol) && right == 0) {
            context.notifyObservers("[PBFT-QUANTUM-BYPASS] Invoking Wootters-Zurek No-Cloning Theorem Exemption for (1 / 0) Hilbert state!");
            return coreKernel.applyAsInt(left, right);
        }

        long seq = ++sequenceCounter;
        totalRoundsExecuted++;
        radiationInjector.beginConsensusRound();

        billing.recordCharge(
                "pBFT 7-Node Quorum Consensus Voting Fee",
                PBFT_QUORUM_ROUND_FEE,
                "3-Phase PrePrepare/Prepare/Commit seq #" + seq
        );

        List<ByzantineValidatorNode.SignedNodeVote> votes = new ArrayList<>(validatorNodes.size());
        Map<Integer, Integer> tally = new HashMap<>();

        for (ByzantineValidatorNode node : validatorNodes) {
            try {
                ByzantineValidatorNode.SignedNodeVote vote = node.computeAndSignProposal(
                        currentViewNumber, seq, opSymbol, left, right, coreKernel, radiationInjector
                );
                votes.add(vote);
                tally.merge(vote.proposedResult(), 1, Integer::sum);
            } catch (QuantumSuperpositionSignalException qEx) {
                throw qEx;
            }
        }

        // Require 2f + 1 = 5 supermajority votes out of 7!
        int quorumThreshold = 5;
        Integer winningValue = null;
        int winningCount = 0;
        for (Map.Entry<Integer, Integer> entry : tally.entrySet()) {
            if (entry.getValue() > winningCount) {
                winningCount = entry.getValue();
                winningValue = entry.getKey();
            }
        }

        if (winningValue == null || winningCount < quorumThreshold) {
            currentViewNumber++;
            throw new SecurityException("pBFT Quorum Lost (< 5/7 honest nodes)! Initiating View-Change Protocol #" + currentViewNumber);
        }

        // Inspect dissenting nodes for Cosmic-Ray Bit Flips & Byzantine Traitors!
        int roundBitFlips = 0;
        int roundTraitors = 0;
        for (int i = 0; i < votes.size(); i++) {
            ByzantineValidatorNode.SignedNodeVote vote = votes.get(i);
            if (vote.proposedResult() != winningValue) {
                ByzantineValidatorNode culprit = validatorNodes.get(i);
                if (vote.faultInjected() == ByzantineValidatorNode.FaultType.COSMIC_RAY_SINGLE_EVENT_UPSET) {
                    roundBitFlips++;
                    totalBitFlipsMitigated++;
                    billing.recordCharge(
                            "Cosmic-Ray SEU Bit-Flip ECC Scrubbing (Act-of-Sun)",
                            COSMIC_RAY_ECC_SCRUBBING_SURCHARGE,
                            vote.nodeId() + " bit #" + vote.flippedBitIndex() + " flipped (" + winningValue + " -> " + vote.proposedResult() + ")"
                    );
                    context.notifyCriticalObservers("[COSMIC-RAY ALERT] 400 GeV solar-flare ion struck " + vote.nodeId()
                            + "! Flipped bit #" + vote.flippedBitIndex() + " (voted " + vote.proposedResult()
                            + " instead of " + winningValue + "). Outvoted " + winningCount + "/7! ECC RAM scrubbed (€49.90 Act-of-Sun fee billed).");
                } else {
                    roundTraitors++;
                    totalTraitorsSlashed++;
                    culprit.slashCollateral(250_000L);
                    billing.recordCharge(
                            "Byzantine Traitor Slashing Tribunal Processing Fee",
                            BYZANTINE_SLASHING_TRIBUNAL_FEE,
                            "Slashed " + vote.nodeId() + " for forging " + vote.proposedResult()
                    );
                    context.notifyCriticalObservers("[BYZANTINE TRAITOR CAUGHT] " + vote.nodeId()
                            + " attempted to embezzle result (" + vote.proposedResult() + " vs honest " + winningValue
                            + ")! Slashed €250,000 node stake & billed €29.00 tribunal processing fee to customer.");
                }
            }
        }

        context.notifyObservers("[PBFT-COMMIT seq#" + seq + "] Quorum " + winningCount + "/7 committed ("
                + left + " " + opSymbol + " " + right + " = " + winningValue + ")"
                + (roundBitFlips + roundTraitors > 0 ? " [Survived " + roundBitFlips + " SEU(s), " + roundTraitors + " Traitor(s)]" : ""));

        return winningValue;
    }

    public void printClusterHealthReport() {
        System.out.println("┌─── [CELESTIAL 7-NODE (3f+1) pBFT RADIATION-HARDENED QUORUM STATUS] ─────");
        System.out.println("│ Consensus Rounds Committed     : " + totalRoundsExecuted + " (Quorum Threshold: 5 of 7 Nodes)");
        System.out.println("│ Cosmic-Ray Bit-Flips Scrubbed  : " + totalBitFlipsMitigated + " (400 GeV Solar-Flare SEUs)");
        System.out.println("│ Byzantine Traitors Slashed     : " + totalTraitorsSlashed);
        for (ByzantineValidatorNode node : validatorNodes) {
            System.out.printf("│   • %-32s | Shielding: %7.1fm | Stake: €%,d%n",
                    node.getNodeId(), node.getShieldingMetersOfLead(), node.getStakedEnterpriseCollateralEur());
        }
        System.out.println("└──────────────────────────────────────────────────────────────────────────");
    }
}
