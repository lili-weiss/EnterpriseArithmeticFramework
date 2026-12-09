package com.enterprisecorp.eaf.licensing;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class FinOpsBillingLedger {
    private static final BigDecimal BLOCKCHAIN_GAS_FLAT_RATE = new BigDecimal("499.00");
    private static final BigDecimal AI_INSURANCE_MONTHLY_FEE = new BigDecimal("1200.00");
    private static final BigDecimal ARCHITECTURE_ALIGNMENT_RATE = new BigDecimal("0.18");
    private static final BigDecimal STATUTORY_VAT_RATE = new BigDecimal("0.19");

    private final List<BillingLineItem> overageItems = new ArrayList<>();
    private final Map<String, BigDecimal> recurringSubscriptions = new LinkedHashMap<>();
    private final int provisionedVcpus = 4;
    private boolean heisenbergComplianceSurchargeActive = false;

    public synchronized void enableExactComplianceTimestamps() {
        if (!heisenbergComplianceSurchargeActive) {
            this.heisenbergComplianceSurchargeActive = true;
            System.out.println("[FINOPS-ALERT] Exact Value + Exact Nanosecond Audit Timestamp requested! Heisenberg Uncertainty Surcharge triggered (vCPU multiplier 2x).");
        }
    }

    public synchronized boolean isHeisenbergComplianceSurchargeActive() {
        return heisenbergComplianceSurchargeActive;
    }

    public synchronized void recordCharge(String category, BigDecimal amountEur, String detail) {
        overageItems.add(new BillingLineItem(category, amountEur, detail));
    }

    public synchronized void recordRecurringSubscription(String subscriptionLabel, BigDecimal monthlyAmountEur) {
        recurringSubscriptions.put(subscriptionLabel, monthlyAmountEur.setScale(2, RoundingMode.HALF_UP));
    }

    public synchronized Map<String, BigDecimal> getRecurringSubscriptions() {
        return Collections.unmodifiableMap(new LinkedHashMap<>(recurringSubscriptions));
    }

    public synchronized BigDecimal calculateCustomRecurringSubscriptions() {
        return recurringSubscriptions.values().stream()
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
    }

    public synchronized List<BillingLineItem> getOverageItems() {
        return Collections.unmodifiableList(new ArrayList<>(overageItems));
    }

    public int getProvisionedVcpus() {
        return provisionedVcpus;
    }

    public int getEffectiveBilledVcpus(EnterpriseLicenseVault vault) {
        // Celestial pBFT multiplies base vCPUs by 7 replicas across orbital/bunker zones!
        int replicaMultiplier = vault.isCelestialPbftActive() ? 7 : 1;
        int heisenbergMultiplier = heisenbergComplianceSurchargeActive ? 2 : 1;
        return Math.multiplyExact(Math.multiplyExact(provisionedVcpus, replicaMultiplier),
                Math.multiplyExact(heisenbergMultiplier, vault.getRegisteredMultiverseBranches()));
    }

    public BigDecimal calculateNotationSubscriptions(EnterpriseLicenseVault vault) {
        return (vault.isRomanNumeralsActive() ? new BigDecimal("1999.00") : BigDecimal.ZERO)
                .add(vault.isNullaZeroActive() ? new BigDecimal("499.00") : BigDecimal.ZERO);
    }

    public synchronized BigDecimal calculateOverageSubtotal() {
        return overageItems.stream()
                .map(BillingLineItem::getAmountEur)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);
    }

    public synchronized BigDecimal calculateGrandTotal(EnterpriseLicenseVault vault) {
        BigDecimal baseLicense = vault.getMonthlyBaseRatePerVcpu()
                .multiply(BigDecimal.valueOf(getEffectiveBilledVcpus(vault)));
        BigDecimal overages = calculateOverageSubtotal();
        BigDecimal insurance = vault.isAiHallucinationInsuranceActive() ? AI_INSURANCE_MONTHLY_FEE : BigDecimal.ZERO;
        BigDecimal gasFee = vault.isPlatinumActive() ? BLOCKCHAIN_GAS_FLAT_RATE : BigDecimal.ZERO;

        BigDecimal netSubtotal = baseLicense.add(overages).add(insurance).add(gasFee)
                .add(calculateNotationSubscriptions(vault))
                .add(calculateCustomRecurringSubscriptions());
        BigDecimal alignmentFee = netSubtotal.multiply(ARCHITECTURE_ALIGNMENT_RATE).setScale(2, RoundingMode.HALF_UP);
        BigDecimal preTax = netSubtotal.add(alignmentFee);
        BigDecimal vat = preTax.multiply(STATUTORY_VAT_RATE).setScale(2, RoundingMode.HALF_UP);
        return preTax.add(vat).setScale(2, RoundingMode.HALF_UP);
    }

    public synchronized void printItemizedEnterpriseInvoice(EnterpriseLicenseVault vault, int minedBlockchainBlocks) {
        Map<String, BigDecimal> groupedSums = new LinkedHashMap<>();
        Map<String, Integer> groupedCounts = new LinkedHashMap<>();
        for (BillingLineItem item : overageItems) {
            groupedSums.merge(item.getCategory(), item.getAmountEur(), BigDecimal::add);
            groupedCounts.merge(item.getCategory(), 1, Integer::sum);
        }

        int effectiveVcpus = getEffectiveBilledVcpus(vault);
        BigDecimal basePerVcpu = vault.getMonthlyBaseRatePerVcpu();
        BigDecimal baseTotal = basePerVcpu.multiply(BigDecimal.valueOf(effectiveVcpus)).setScale(2, RoundingMode.HALF_UP);
        BigDecimal overageTotal = calculateOverageSubtotal();
        BigDecimal insurance = vault.isAiHallucinationInsuranceActive()
                ? AI_INSURANCE_MONTHLY_FEE
                : BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        BigDecimal gasFee = vault.isPlatinumActive()
                ? BLOCKCHAIN_GAS_FLAT_RATE
                : BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);

        BigDecimal notationSubscriptions = calculateNotationSubscriptions(vault);
        BigDecimal customSubscriptions = calculateCustomRecurringSubscriptions();
        BigDecimal netVolume = baseTotal.add(overageTotal).add(insurance).add(gasFee)
                .add(notationSubscriptions)
                .add(customSubscriptions);
        BigDecimal alignmentFee = netVolume.multiply(ARCHITECTURE_ALIGNMENT_RATE).setScale(2, RoundingMode.HALF_UP);
        BigDecimal taxableAmount = netVolume.add(alignmentFee);
        BigDecimal vat = taxableAmount.multiply(STATUTORY_VAT_RATE).setScale(2, RoundingMode.HALF_UP);
        BigDecimal grandTotal = taxableAmount.add(vat);

        String vcpuExplanation = String.format("%d (4 base x %d pBFT x %d branches x %d audit)",
                effectiveVcpus, vault.isCelestialPbftActive() ? 7 : 1,
                vault.getRegisteredMultiverseBranches(), heisenbergComplianceSurchargeActive ? 2 : 1);

        System.out.println("\n╔═══════════════════════════════════════════════════════════════════════════╗");
        System.out.println("║      EAF OFFICIAL ENTERPRISE FINOPS & OVERAGE INVOICE (MSA ANNEX IV)      ║");
        System.out.println("╠═══════════════════════════════════════════════════════════════════════════╣");
        System.out.println("║ EnterpriseCorp Global Arithmetic Holdings GmbH & Co. KGaA                 ║");
        System.out.println("║ Seat: Shaft 4B, Level -400m, Frankfurt Subterranean Salt Mine, EU         ║");
        System.out.println("║ Treasury: Pod 06, Boulevard Royal, Grand Duchy of Luxembourg              ║");
        System.out.println("║ Orbital Registered Agent: Halo Station 04, Sun-Earth Lagrange Point L2    ║");
        System.out.println("╠───────────────────────────────────────────────────────────────────────────╣");
        System.out.printf("║ Active Subscription Tier : %-46s ║%n", vault.getHighestActiveTierName());
        System.out.printf("║ Minimum Contract Lock-In : %-46s ║%n", vault.getContractLockInTerm());
        if (vault.isPlutoniumMultiverseActive()) {
            System.out.printf("║ Fictional Everett Branches: %-46d ║%n", vault.getRegisteredMultiverseBranches());
        }
        System.out.printf("║ Billed vCPU Allocation   : %-46s ║%n", vcpuExplanation);
        System.out.println("╠───────────────────────────────────────────────────────────────────────────╣");
        System.out.printf("║ %-52s %20s ║%n", "Base vCPU Subscription (" + effectiveVcpus + " x €" + basePerVcpu + ")", "€" + baseTotal);
        if (vault.isPlatinumActive()) {
            System.out.printf("║ %-52s %20s ║%n", "Mandatory Blockchain Gas Flat-Rate (" + minedBlockchainBlocks + " blocks)", "€" + gasFee);
        }
        if (vault.isAiHallucinationInsuranceActive()) {
            System.out.printf("║ %-52s %20s ║%n", "AI Hallucination & Halting-Problem Insurance", "€" + insurance);
        }
        if (vault.isRomanNumeralsActive()) {
            System.out.printf("║ %-52s %20s ║%n", "Roman Numeral IP Annex (monthly)", "€1999.00");
        }
        if (vault.isNullaZeroActive()) {
            System.out.printf("║ %-52s %20s ║%n", "Nulla-as-a-Service (monthly)", "€499.00");
        }
        for (Map.Entry<String, BigDecimal> subEntry : recurringSubscriptions.entrySet()) {
            String subLabel = subEntry.getKey();
            if (subLabel.length() > 52) {
                subLabel = subLabel.substring(0, 49).concat("...");
            }
            System.out.printf("║ %-52s %20s ║%n", subLabel, "€".concat(subEntry.getValue().toPlainString()));
        }
        System.out.println("╠─── Usage-Based Micropayments, Esoteric & Cosmic-Ray Fees ─────────────────╣");
        if (groupedSums.isEmpty()) {
            System.out.printf("║ %-52s %20s ║%n", "No usage overages recorded", "€0.00");
        } else {
            for (Map.Entry<String, BigDecimal> entry : groupedSums.entrySet()) {
                String label = entry.getKey() + " (x" + groupedCounts.get(entry.getKey()) + ")";
                if (label.length() > 52) label = label.substring(0, 49) + "...";
                System.out.printf("║ %-52s %20s ║%n", label, "€" + entry.getValue().setScale(2, RoundingMode.HALF_UP));
            }
        }
        System.out.println("╠───────────────────────────────────────────────────────────────────────────╣");
        System.out.printf("║ %-52s %20s ║%n", "Net License & Usage Volume", "€" + netVolume);
        System.out.printf("║ %-52s %20s ║%n", "Enterprise Architecture Alignment Fee (18%)", "€" + alignmentFee);
        System.out.printf("║ %-52s %20s ║%n", "Statutory Value-Added Tax (19% MwSt./VAT)", "€" + vat);
        System.out.println("╠═══════════════════════════════════════════════════════════════════════════╣");
        System.out.printf("║ %-52s %20s ║%n", "TOTAL AMOUNT DUE IMMEDIATELY (NET 0 DAYS)", "€" + grandTotal);
        System.out.println("╠───────────────────────────────────────────────────────────────────────────╣");
        System.out.println("║ SATIRE DISCLAIMER: Pure satire & comedy - NO actual invoice (€0.00 owed)! ║");
        System.out.println("╚═══════════════════════════════════════════════════════════════════════════╝");
    }
}
