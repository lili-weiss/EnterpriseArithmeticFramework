package com.enterprisecorp.eaf.licensing;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Locale;

/**
 * Manages cumulative subscriptions up to Plutonium's 500-year Tectonic Lock-In.
 * Roman numeral IP rights remain separately billable, even in alternate universes.
 */
public class EnterpriseLicenseVault {
    private boolean platinumActive = false;
    private boolean diamondActive = false;
    private boolean titaniumActive = false;
    private boolean obsidianBrainfuckActive = false;
    private boolean quantumActive = false;
    private boolean celestialPbftActive = false;
    private boolean plutoniumMultiverseActive = false;
    private boolean romanNumeralsActive = false;
    private boolean nullaZeroActive = false;
    private boolean aiHallucinationInsuranceActive = false;

    private String activeLicenseFingerprint = "COMMUNITY-OPEN-CORE-TRAP";

    public void downgradeToCommunityEdition() {
        this.platinumActive = false;
        this.diamondActive = false;
        this.titaniumActive = false;
        this.obsidianBrainfuckActive = false;
        this.quantumActive = false;
        this.celestialPbftActive = false;
        this.plutoniumMultiverseActive = false;
        this.romanNumeralsActive = false;
        this.nullaZeroActive = false;
        this.aiHallucinationInsuranceActive = false;
        this.activeLicenseFingerprint = "COMMUNITY-OPEN-CORE-TRAP";
        System.out.println("[LICENSE-VAULT] Active Tier: COMMUNITY EDITION (€0.00/mo Open-Core Trap - Operand '1' only, max '1+1+1').");
    }

    public void activatePlatinumLicense(String key) {
        if (key != null && key.startsWith("EAF-PLATINUM-") && key.length() >= 24) {
            this.platinumActive = true;
            this.activeLicenseFingerprint = key.substring(0, 18) + "***";
            System.out.println("[LICENSE-VAULT] PLATINUM TIER activated (€4,990.00/vCPU/mo, 36-mo term). Operands {1, 2} & Chained '-' UNLOCKED.");
        } else {
            throw new SecurityException("Invalid Platinum License Key! Contact Enterprise Sales for a 36-month quote.");
        }
    }

    public void activateDiamondAddOn(String key) {
        if (!platinumActive) {
            throw new IllegalStateException("Diamond Add-On requires an active Platinum Base License (€4,990/mo)!");
        }
        if (key != null && key.startsWith("EAF-DIAMOND-")) {
            this.diamondActive = true;
            this.activeLicenseFingerprint = key.substring(0, 20) + "***";
            System.out.println("[LICENSE-VAULT] DIAMOND ADD-ON activated (€19,490.00/vCPU/mo, 60-mo term). 32-Bit Integers, ZKP Negatives & mTLS 1.3 UNLOCKED.");
        } else {
            throw new SecurityException("Invalid Diamond Key! Negative numbers require Enterprise Diamond Add-On.");
        }
    }

    public void activateTitaniumTensorAddOn(String key) {
        if (!platinumActive || !diamondActive) {
            throw new IllegalStateException("Titanium Tensor Add-On requires active Platinum AND Diamond subscriptions!");
        }
        if (key != null && key.startsWith("EAF-TITANIUM-")) {
            this.titaniumActive = true;
            this.activeLicenseFingerprint = key.substring(0, 21) + "***";
            System.out.println("[LICENSE-VAULT] TITANIUM TENSOR PACK activated (€34,990.00/vCPU/mo, 84-mo term). Multiplication (*) & Classical Division (/) UNLOCKED.");
        } else {
            throw new SecurityException("Invalid Titanium Key! Multiplication and Division require Enterprise Titanium Tensor Pack.");
        }
    }

    public void activateObsidianBrainfuckAddOn(String key) {
        if (!platinumActive || !diamondActive || !titaniumActive) {
            throw new IllegalStateException("Obsidian Esoteric Brainfuck Pack requires Platinum, Diamond, AND Titanium base licenses!");
        }
        if (key != null && key.startsWith("EAF-OBSIDIAN-BRAINFUCK-")) {
            this.obsidianBrainfuckActive = true;
            this.activeLicenseFingerprint = key.substring(0, 23) + "***";
            System.out.println("[LICENSE-VAULT] OBSIDIAN ESOTERIC BRAINFUCK PACK activated (€79,990.00/vCPU/mo, 96-mo Anti-Fork Covenant).");
        } else {
            throw new SecurityException("Unlicensed Esoteric Escape Attempt! Executing Brainfuck requires Obsidian Esoteric Pack.");
        }
    }

    public void activateQuantumSingularityAddOn(String key) {
        if (!platinumActive || !diamondActive || !titaniumActive || !obsidianBrainfuckActive) {
            throw new IllegalStateException("Quantum Singularity Tier requires Platinum, Diamond, Titanium, AND Obsidian Brainfuck base licenses!");
        }
        if (key != null && key.startsWith("EAF-QUANTUM-SCHROEDINGER-")) {
            this.quantumActive = true;
            this.activeLicenseFingerprint = key.substring(0, 24) + "***";
            System.out.println("[LICENSE-VAULT] QUANTUM SINGULARITY TIER activated (€145,000.00/vCPU/mo, 99-yr contract). Division-by-Zero Superposition UNLOCKED.");
        } else {
            throw new SecurityException("Division by zero requires Enterprise Quantum Singularity License.");
        }
    }

    public void activateCelestialPbftAddOn(String key) {
        if (!platinumActive || !diamondActive || !titaniumActive || !obsidianBrainfuckActive || !quantumActive) {
            throw new IllegalStateException("Celestial pBFT Radiation Shield requires ALL five preceding Enterprise tiers!");
        }
        if (key != null && key.startsWith("EAF-CELESTIAL-PBFT-")) {
            this.celestialPbftActive = true;
            this.activeLicenseFingerprint = key.substring(0, 22) + "***";
            System.out.println("[LICENSE-VAULT] CELESTIAL pBFT COSMIC-SHIELD TIER activated (€249,990.00/vCPU/mo, 250-Year Galactic Dynasty Lock-In).");
            System.out.println("                7-Node (3f+1) Geo/Orbital Byzantine Quorum & Solar-Flare Bit-Flip Scrubbing UNLOCKED.");
        } else {
            throw new SecurityException("Cosmic-Ray pBFT protection requires a valid EAF-CELESTIAL-PBFT license key!");
        }
    }

    public void activatePlutoniumMultiverseAddOn(String key) {
        if (!celestialPbftActive) {
            throw new IllegalStateException("Plutonium requires Celestial pBFT. All universes must first pass procurement.");
        }
        if (key == null || !key.startsWith("EAF-PLUTONIUM-") || key.length() < 24) {
            throw new SecurityException("Invalid Plutonium key. Parallel-you has already signed the 500-year agreement.");
        }
        plutoniumMultiverseActive = true;
        activeLicenseFingerprint = key.substring(0, 20).concat("***");
        System.out.println("[LICENSE-VAULT] PLUTONIUM MULTIVERSE PACK activated (€1,290,000/vCPU/mo, 500-Year Tectonic Lock-In).");
        System.out.println("                1,024 fictional Everett branches billed; only one JVM actually runs.");
    }

    public void activateRomanNumeralAddOn(String key) {
        if (!diamondActive) {
            throw new IllegalStateException("Roman Numeral IP Annex requires Diamond or above. Antiquity is not an open-source license.");
        }
        if (key == null || !key.startsWith("EAF-ROMAN-")) {
            throw new SecurityException("Invalid Roman IP deed. Please obtain a wax-sealed Senate purchase order.");
        }
        romanNumeralsActive = true;
        System.out.println("[LICENSE-VAULT] ROMAN NUMERAL IP ANNEX active (€1,999/mo + €0.49 per input/output glyph).");
    }

    public void activateNullaZeroAddOn(String key) {
        if (!romanNumeralsActive) {
            throw new IllegalStateException("Nulla-as-a-Service requires the Roman Numeral IP Annex. Nothing is sold separately.");
        }
        if (key == null || !key.startsWith("EAF-NULLA-")) {
            throw new SecurityException("Invalid Nulla policy. Absence of a key is not a licensed zero.");
        }
        nullaZeroActive = true;
        System.out.println("[LICENSE-VAULT] NULLA-AS-A-SERVICE active (€499/mo + €0.99 per N import/export). Nothing, now recurring.");
    }

    public void activateAiHallucinationInsurance(String policyId) {
        if (policyId != null && policyId.startsWith("EAF-INSURE-")) {
            this.aiHallucinationInsuranceActive = true;
            System.out.println("[LICENSE-VAULT] AI Hallucination & Halting-Problem Insurance active (€1,200.00/mo).");
        }
    }

    public void activateUpToTier(String tierName) {
        if (tierName == null) {
            throw new IllegalArgumentException("An Enterprise tier name is required.");
        }
        String upper = tierName.toUpperCase(Locale.ROOT);
        if (!java.util.Set.of("COMMUNITY", "PLATINUM", "DIAMOND", "TITANIUM", "OBSIDIAN",
                "BRAINFUCK", "QUANTUM", "CELESTIAL", "PBFT", "COSMIC", "PLUTONIUM").contains(upper)) {
            throw new IllegalArgumentException("Unknown EAF License Tier: ".concat(tierName));
        }
        downgradeToCommunityEdition();
        if (upper.equals("COMMUNITY")) return;
        activatePlatinumLicense("EAF-PLATINUM-2026-UNLIMITED-SUBTRACTION-9999");
        if (upper.equals("PLATINUM")) return;
        activateDiamondAddOn("EAF-DIAMOND-NEGATIVE-NUMBERS-ZKP-2026-X99");
        if (upper.equals("DIAMOND")) return;
        activateTitaniumTensorAddOn("EAF-TITANIUM-TENSOR-MUL-DIV-2026-HYPER99");
        if (upper.equals("TITANIUM")) return;
        activateObsidianBrainfuckAddOn("EAF-OBSIDIAN-BRAINFUCK-HOSTILE-TAKEOVER-2027");
        if (upper.equals("OBSIDIAN") || upper.equals("BRAINFUCK")) return;
        activateQuantumSingularityAddOn("EAF-QUANTUM-SCHROEDINGER-2026-ALL-INTEGERS-INF");
        if (upper.equals("QUANTUM")) return;
        activateCelestialPbftAddOn("EAF-CELESTIAL-PBFT-COSMIC-RAY-SHIELD-2027-L2");
        if (upper.equals("PLUTONIUM")) {
            activatePlutoniumMultiverseAddOn("EAF-PLUTONIUM-EVERETT-500-YEAR-TECTONIC");
        }
    }

    public boolean isPlatinumActive() { return platinumActive; }
    public boolean isDiamondActive() { return diamondActive; }
    public boolean isTitaniumActive() { return titaniumActive; }
    public boolean isObsidianBrainfuckActive() { return obsidianBrainfuckActive; }
    public boolean isQuantumActive() { return quantumActive; }
    public boolean isCelestialPbftActive() { return celestialPbftActive; }
    public boolean isPlutoniumMultiverseActive() { return plutoniumMultiverseActive; }
    public boolean isRomanNumeralsActive() { return romanNumeralsActive; }
    public boolean isNullaZeroActive() { return nullaZeroActive; }
    public int getRegisteredMultiverseBranches() { return plutoniumMultiverseActive ? 1024 : 1; }
    public boolean isAiHallucinationInsuranceActive() { return aiHallucinationInsuranceActive; }
    public String getLicenseFingerprint() { return activeLicenseFingerprint; }

    public String getHighestActiveTierName() {
        if (plutoniumMultiverseActive) return "PLUTONIUM-MULTIVERSE";
        if (celestialPbftActive) return "CELESTIAL-PBFT-COSMIC";
        if (quantumActive) return "QUANTUM-SINGULARITY";
        if (obsidianBrainfuckActive) return "OBSIDIAN-BRAINFUCK";
        if (titaniumActive) return "TITANIUM-TENSOR";
        if (diamondActive) return "DIAMOND";
        if (platinumActive) return "PLATINUM";
        return "COMMUNITY";
    }

    public BigDecimal getMonthlyBaseRatePerVcpu() {
        if (plutoniumMultiverseActive) return new BigDecimal("1290000.00");
        if (celestialPbftActive) return new BigDecimal("249990.00");
        if (quantumActive) return new BigDecimal("145000.00");
        if (obsidianBrainfuckActive) return new BigDecimal("79990.00");
        if (titaniumActive) return new BigDecimal("34990.00");
        if (diamondActive) return new BigDecimal("19490.00");
        if (platinumActive) return new BigDecimal("4990.00");
        return BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
    }

    public String getContractLockInTerm() {
        if (plutoniumMultiverseActive) return "500 Years (Tectonic Lock-In)";
        if (celestialPbftActive) return "250 Years (Galactic Dynasty Binding)";
        if (quantumActive) return "99 Years (or Heat Death of Universe)";
        if (obsidianBrainfuckActive) return "96 Months (Anti-Fork Covenant)";
        if (titaniumActive) return "84 Months (Non-Cancellable)";
        if (diamondActive) return "60 Months";
        if (platinumActive) return "36 Months";
        return "None (Open-Core Trap)";
    }
}
