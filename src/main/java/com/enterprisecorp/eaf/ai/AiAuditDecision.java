package com.enterprisecorp.eaf.ai;

import java.util.List;

public record AiAuditDecision(
        String modelIdentifier,
        double samplingTemperature,
        int thinkingTokensBurned,
        double ethicalAlignmentScore,
        double hallucinationRisk,
        boolean hallucinated,
        int classicalSiliconResult,
        int postAuditResult,
        List<String> triggeredFlags,
        String chainOfThoughtTrace,
        String auditorNarrative
) {}
