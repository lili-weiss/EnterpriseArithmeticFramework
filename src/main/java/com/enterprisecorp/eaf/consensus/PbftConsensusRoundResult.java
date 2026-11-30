package com.enterprisecorp.eaf.consensus;

import java.util.List;

public record PbftConsensusRoundResult(
        long sequenceNumber,
        int agreedValue,
        int matchingVotes,
        int totalNodes,
        int cosmicRayBitFlipsScrubbed,
        int byzantineTraitorsSlashed,
        List<ByzantineValidatorNode.SignedNodeVote> allVotes
) {}
