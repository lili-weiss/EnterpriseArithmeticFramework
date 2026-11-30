package com.enterprisecorp.eaf.consensus;

import java.security.SecureRandom;

/**
 * Simulates galactic cosmic rays (400 GeV Iron-56 solar-flare ions causing DRAM Single-Event Upsets)
 * and offshore Byzantine traitor nodes attempting to embezzle integer value.
 */
public class CosmicRayIonizingRadiationInjector {
    public record FaultOutcome(
            int registerValue,
            ByzantineValidatorNode.FaultType faultType,
            int flippedBitIndex
    ) {}

    private final SecureRandom entropy = new SecureRandom();
    private boolean solarSuperstormArmed = false;
    private double backgroundCosmicRayProbability = 0.08; // 8% chance on unshielded orbital node

    public void armGuaranteedSolarSuperstorm() {
        this.solarSuperstormArmed = true;
    }

    public boolean consumeSolarSuperstormIfArmed() {
        if (solarSuperstormArmed) {
            solarSuperstormArmed = false;
            return true;
        }
        return false;
    }

    public void setBackgroundCosmicRayProbability(double probability) {
        this.backgroundCosmicRayProbability = Math.max(0.0, Math.min(1.0, probability));
    }

    private boolean forceFaultThisRound = false;

    public void beginConsensusRound() {
        this.forceFaultThisRound = consumeSolarSuperstormIfArmed();
    }

    public FaultOutcome maybeCorruptRegister(ByzantineValidatorNode node, int honestValue) {
        // 1. Orbital Lagrange-L2 Satellite has 0.0m lead shielding -> vulnerable to solar-flare bit flips!
        if (node.getShieldingMetersOfLead() == 0.0) {
            if (forceFaultThisRound || entropy.nextDouble() < backgroundCosmicRayProbability) {
                int bitToFlip = entropy.nextInt(16); // Flip one of lower 16 bits for dramatic visibility
                int corrupted = honestValue ^ (1 << bitToFlip);
                return new FaultOutcome(
                        corrupted,
                        ByzantineValidatorNode.FaultType.COSMIC_RAY_SINGLE_EVENT_UPSET,
                        bitToFlip
                );
            }
        }

        // 2. Offshore Tax-Haven Node turns Byzantine traitor during a solar storm to skim +1337!
        if (forceFaultThisRound && node.getNodeId().contains("LUXEMBOURG")) {
            return new FaultOutcome(
                    honestValue + 1337,
                    ByzantineValidatorNode.FaultType.BYZANTINE_OFFSHORE_TRAITOR,
                    -1
            );
        }

        return new FaultOutcome(honestValue, ByzantineValidatorNode.FaultType.HONEST_ECC_CLEAN, -1);
    }
}
