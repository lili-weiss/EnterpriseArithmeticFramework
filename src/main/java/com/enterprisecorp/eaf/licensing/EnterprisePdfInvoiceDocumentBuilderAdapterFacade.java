package com.enterprisecorp.eaf.licensing;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

// Zero-dependency ISO/IEC-99999 satirical PDF 1.4 invoice renderer crossing the
// Singleton, Factory, AbstractFactory, Builder, Prototype, Adapter, Composite,
// Decorator, Facade, Proxy, Command, Iterator, Memento, Observer, State,
// Strategy, TemplateMethod, and Visitor enterprise governance boundaries.
public final class EnterprisePdfInvoiceDocumentBuilderAdapterFacade {
    public static final String LEGAL_ENTITY_NAME =
            "EnterpriseCorp Global Arithmetic Holdings GmbH & Co. KGaA";
    public static final String REGISTERED_SEAT =
            "Shaft 4B, Level -400m, Frankfurt Subterranean Salt Mine, EU";
    public static final String OFFSHORE_TREASURY =
            "Pod 06, Boulevard Royal, Grand Duchy of Luxembourg";
    public static final String ORBITAL_REGISTERED_AGENT =
            "Halo Station 04, Sun\u2013Earth Lagrange Point L2";

    private static final BigDecimal ALIGNMENT_RATE = new BigDecimal("0.18");
    private static final BigDecimal STATUTORY_VAT_RATE = new BigDecimal("0.19");
    private static final BigDecimal BLOCKCHAIN_GAS_FEE = new BigDecimal("499.00");
    private static final BigDecimal AI_INSURANCE_FEE = new BigDecimal("1200.00");
    private static final BigDecimal ROMAN_SUB_FEE = new BigDecimal("1999.00");
    private static final BigDecimal NULLA_SUB_FEE = new BigDecimal("499.00");

    private EnterprisePdfInvoiceDocumentBuilderAdapterFacade() {
    }

    public static Path writeSatiricalInvoicePdf(
            Path destinationPath,
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            int minedBlockchainBlocks,
            String debtorOrganizationLabel) throws IOException {
        byte[] pdfBytes = buildSatiricalInvoicePdfBytes(
                vault,
                billing,
                minedBlockchainBlocks,
                debtorOrganizationLabel);
        Path parentDirectory = destinationPath.toAbsolutePath().getParent();
        if (parentDirectory != null) {
            Files.createDirectories(parentDirectory);
        }
        Files.write(destinationPath, pdfBytes);
        return destinationPath;
    }

    public static byte[] buildSatiricalInvoicePdfBytes(
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            int minedBlockchainBlocks,
            String debtorOrganizationLabel) {
        String effectiveDebtor = (debtorOrganizationLabel == null || debtorOrganizationLabel.isBlank())
                ? "SubZero IceDebt AG (Authorized Smart-Fridge K8s Cluster)"
                : debtorOrganizationLabel.trim();

        int effectiveVcpus = billing.getEffectiveBilledVcpus(vault);
        BigDecimal basePerVcpu = vault.getMonthlyBaseRatePerVcpu();
        BigDecimal baseTotal = basePerVcpu
                .multiply(BigDecimal.valueOf(effectiveVcpus))
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal gasFee = vault.isPlatinumActive()
                ? BLOCKCHAIN_GAS_FEE
                : BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        BigDecimal insuranceFee = vault.isAiHallucinationInsuranceActive()
                ? AI_INSURANCE_FEE
                : BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        BigDecimal notationSubs = billing.calculateNotationSubscriptions(vault)
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal customSubs = billing.calculateCustomRecurringSubscriptions();
        BigDecimal overageTotal = billing.calculateOverageSubtotal();

        BigDecimal netVolume = baseTotal
                .add(gasFee)
                .add(insuranceFee)
                .add(notationSubs)
                .add(customSubs)
                .add(overageTotal)
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal alignmentFee = netVolume
                .multiply(ALIGNMENT_RATE)
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal taxableBase = netVolume.add(alignmentFee).setScale(2, RoundingMode.HALF_UP);
        BigDecimal statutoryVat = taxableBase
                .multiply(STATUTORY_VAT_RATE)
                .setScale(2, RoundingMode.HALF_UP);
        BigDecimal grandTotal = taxableBase.add(statutoryVat).setScale(2, RoundingMode.HALF_UP);

        String issueDateIso = LocalDate.now().toString();
        int hashSeed = Math.abs(
                vault.getHighestActiveTierName().hashCode()
                        ^ grandTotal.toPlainString().hashCode()
                        ^ effectiveDebtor.hashCode());
        int sixDigitNumber = Math.addExact(100000, Math.floorMod(hashSeed, 900000));
        String invoiceNumber = String.format(Locale.ROOT, "INV-2026-LUX-L2-%06d", sixDigitNumber);

        String vcpuFormula = String.format(
                Locale.ROOT,
                "%d vCPUs (%d base x %d pBFT x %d branches x %d audit)",
                effectiveVcpus,
                billing.getProvisionedVcpus(),
                vault.isCelestialPbftActive() ? 7 : 1,
                vault.getRegisteredMultiverseBranches(),
                billing.isHeisenbergComplianceSurchargeActive() ? 2 : 1);

        List<EnterprisePdfInvoiceLineItemRecordBuilder> rows = buildItemizedRows(
                vault,
                billing,
                effectiveVcpus,
                basePerVcpu,
                baseTotal,
                minedBlockchainBlocks);

        List<List<String>> pageBgStreams = new ArrayList<>();
        List<List<String>> pageFgStreams = new ArrayList<>();
        List<String> currentBgOps = new ArrayList<>();
        pageBgStreams.add(currentBgOps);
        List<String> currentOps = startNewInvoicePage(pageFgStreams, true, invoiceNumber);
        double cursorY = 750.0;

        // Metadata boxes on Page 1 (background fills placed in currentBgOps so watermark stays legible)
        double metaBoxHeight = 86.0;
        double metaBoxBottom = subPt(cursorY, metaBoxHeight);
        appendRectFillStroke(currentBgOps, 36.0, metaBoxBottom, 254.0, metaBoxHeight, 0.7, 0.97, 0.98, 0.99, 0.79, 0.84, 0.89);
        appendText(currentOps, "BILL TO (CONTAMINATED CORTEX LICENSEE)", 44.0, Double.sum(metaBoxBottom, 74.0), "F2", 7.1, 0.11, 0.31, 0.85);

        List<String> debtorLines = wrapText(effectiveDebtor, 38);
        double leftLineY = Double.sum(metaBoxBottom, 61.5);
        int maxDebtorLines = Math.min(2, debtorLines.size());
        for (int lineIndex = 0; lineIndex < maxDebtorLines; lineIndex = Math.incrementExact(lineIndex)) {
            appendText(currentOps, debtorLines.get(lineIndex), 44.0, leftLineY, "F2", 8.4, 0.06, 0.09, 0.16);
            leftLineY = subPt(leftLineY, 10.5);
        }
        appendText(currentOps, "Attn: Authorized CIO / Appliance Fleet & Heirs", 44.0, leftLineY, "F1", 7.0, 0.28, 0.33, 0.41);
        leftLineY = subPt(leftLineY, 10.0);
        appendText(currentOps, "License Fingerprint: ".concat(vault.getLicenseFingerprint()), 44.0, leftLineY, "F1", 7.0, 0.28, 0.33, 0.41);
        leftLineY = subPt(leftLineY, 10.0);
        appendText(currentOps, "Exposure: MSA Section 2 Optical Lock-In Confirmed", 44.0, leftLineY, "F1", 7.0, 0.28, 0.33, 0.41);

        appendRectFillStroke(currentBgOps, 300.0, metaBoxBottom, 259.28, metaBoxHeight, 0.7, 0.97, 0.98, 0.99, 0.79, 0.84, 0.89);
        appendText(currentOps, "CONTRACT, QUORUM & TELEMETRY SUMMARY", 308.0, Double.sum(metaBoxBottom, 74.0), "F2", 7.1, 0.11, 0.31, 0.85);
        appendMetaRow(currentOps, 308.0, Double.sum(metaBoxBottom, 62.0), "Issue / Due Date:", issueDateIso.concat(" (NET 0 DAYS)"));
        appendMetaRow(currentOps, 308.0, Double.sum(metaBoxBottom, 51.5), "Active Tier:", vault.getHighestActiveTierName());
        appendMetaRow(currentOps, 308.0, Double.sum(metaBoxBottom, 41.0), "Minimum Lock-In:", vault.getContractLockInTerm());
        appendMetaRow(currentOps, 308.0, Double.sum(metaBoxBottom, 30.5), "Billed vCPUs:", truncateAscii(vcpuFormula, 36));
        appendMetaRow(currentOps, 308.0, Double.sum(metaBoxBottom, 20.0), "PoW Audit Chain:", String.format(Locale.ROOT, "%d SHA-256 blocks mined", minedBlockchainBlocks));
        appendMetaRow(currentOps, 308.0, Double.sum(metaBoxBottom, 9.5), "Tariff Schedule:", "EAF-FINOPS-MSA-ANNEX-IV-REV9");

        cursorY = subPt(metaBoxBottom, 10.0);
        cursorY = appendTableHeader(currentOps, cursorY);

        for (int rowIndex = 0; rowIndex < rows.size(); rowIndex = Math.incrementExact(rowIndex)) {
            EnterprisePdfInvoiceLineItemRecordBuilder row = rows.get(rowIndex);
            List<String> wrappedTitle = wrapText(row.title, 40);
            List<String> wrappedDetail = row.detail.isEmpty() ? List.of() : wrapText(row.detail, 48);
            double rowHeight = Math.max(
                    18.0,
                    Double.sum(7.0, Double.sum(mulPt(wrappedTitle.size(), 9.2), mulPt(wrappedDetail.size(), 8.0))));

            if (Double.compare(subPt(cursorY, rowHeight), 116.0) < 0) {
                currentBgOps = new ArrayList<>();
                pageBgStreams.add(currentBgOps);
                currentOps = startNewInvoicePage(pageFgStreams, false, invoiceNumber);
                cursorY = appendTableHeader(currentOps, 772.0);
            }

            double rowBottom = subPt(cursorY, rowHeight);
            if (Math.floorMod(rowIndex, 2) == 1) {
                appendRectFill(currentBgOps, 36.0, rowBottom, 523.28, rowHeight, 0.965, 0.975, 0.99);
            }
            appendHorizontalLine(currentBgOps, 36.0, 559.28, rowBottom, 0.45, 0.84, 0.88, 0.92);

            double firstBaseline = subPt(cursorY, 10.2);
            appendText(currentOps, truncateAscii(row.sku, 16), 41.0, firstBaseline, "F4", 6.7, 0.11, 0.31, 0.85);

            double descY = firstBaseline;
            for (String titlePart : wrappedTitle) {
                appendText(currentOps, titlePart, 122.0, descY, "F2", 7.5, 0.06, 0.09, 0.16);
                descY = subPt(descY, 9.0);
            }
            for (String detailPart : wrappedDetail) {
                appendText(currentOps, detailPart, 122.0, Double.sum(descY, 0.5), "F1", 6.4, 0.33, 0.39, 0.47);
                descY = subPt(descY, 8.0);
            }

            appendTextRight(currentOps, row.qtyText, 382.0, firstBaseline, "F3", 6.9, 0.18, 0.22, 0.29);
            appendTextRight(currentOps, row.unitText, 454.0, firstBaseline, "F3", 6.9, 0.18, 0.22, 0.29);
            appendTextRight(currentOps, row.amountText, 554.28, firstBaseline, "F4", 7.1, 0.06, 0.09, 0.16);

            cursorY = rowBottom;
        }

        // Summary & Remittance Block
        if (Double.compare(subPt(cursorY, 152.0), 106.0) < 0) {
            currentBgOps = new ArrayList<>();
            pageBgStreams.add(currentBgOps);
            currentOps = startNewInvoicePage(pageFgStreams, false, invoiceNumber);
            cursorY = 772.0;
        }

        double summaryTop = subPt(cursorY, 10.0);
        double totalsLeftX = 314.0;
        double summaryY = subPt(summaryTop, 4.0);

        appendHorizontalLine(currentOps, totalsLeftX, 559.28, Double.sum(summaryY, 9.0), 0.6, 0.72, 0.78, 0.85);
        appendText(currentOps, "Net License & Usage Volume", Double.sum(totalsLeftX, 2.0), summaryY, "F2", 7.6, 0.06, 0.09, 0.16);
        appendTextRight(currentOps, formatEur(netVolume), 557.28, summaryY, "F4", 7.6, 0.06, 0.09, 0.16);
        summaryY = subPt(summaryY, 13.0);

        appendText(currentOps, "Architecture Alignment Fee (18%)", Double.sum(totalsLeftX, 2.0), summaryY, "F1", 7.2, 0.26, 0.31, 0.39);
        appendTextRight(currentOps, formatEur(alignmentFee), 557.28, summaryY, "F3", 7.2, 0.06, 0.09, 0.16);
        summaryY = subPt(summaryY, 13.0);

        appendHorizontalLine(currentOps, totalsLeftX, 559.28, Double.sum(summaryY, 9.0), 0.6, 0.72, 0.78, 0.85);
        appendText(currentOps, "Taxable Base (Bemessungsgrundlage)", Double.sum(totalsLeftX, 2.0), summaryY, "F2", 7.6, 0.06, 0.09, 0.16);
        appendTextRight(currentOps, formatEur(taxableBase), 557.28, summaryY, "F4", 7.6, 0.06, 0.09, 0.16);
        summaryY = subPt(summaryY, 13.0);

        appendText(currentOps, "Statutory VAT / MwSt. (19%)", Double.sum(totalsLeftX, 2.0), summaryY, "F1", 7.2, 0.26, 0.31, 0.39);
        appendTextRight(currentOps, formatEur(statutoryVat), 557.28, summaryY, "F3", 7.2, 0.06, 0.09, 0.16);
        summaryY = subPt(summaryY, 13.0);

        double grandBoxBottom = subPt(summaryY, 40.0);
        appendRectFillStroke(currentOps, totalsLeftX, grandBoxBottom, 245.28, 44.0, 1.1, 0.06, 0.09, 0.16, 0.11, 0.31, 0.85);
        appendText(currentOps, "SATIRICAL GRAND TOTAL (NET 0 DAYS)", Double.sum(totalsLeftX, 8.0), Double.sum(grandBoxBottom, 31.0), "F2", 7.0, 0.75, 0.84, 0.99);
        appendTextRight(currentOps, formatEur(grandTotal), 551.28, Double.sum(grandBoxBottom, 17.0), "F4", 11.0, 1.0, 1.0, 1.0);
        appendText(currentOps, "Actual Real-World Amount Payable: €0.00 (Parody)", Double.sum(totalsLeftX, 8.0), Double.sum(grandBoxBottom, 5.5), "F2", 6.8, 0.43, 0.91, 0.72);

        double notesBottom = subPt(summaryTop, 118.0);
        appendRectFillStroke(currentBgOps, 36.0, notesBottom, 266.0, 118.0, 0.6, 0.975, 0.98, 0.99, 0.80, 0.84, 0.90);
        appendText(currentOps, "OFFSHORE SETTLEMENT & GOVERNANCE NOTES (PARODY)", 44.0, subPt(summaryTop, 12.0), "F2", 7.1, 0.11, 0.31, 0.85);
        appendText(currentOps, "Beneficiary: ".concat(LEGAL_ENTITY_NAME), 44.0, subPt(summaryTop, 24.0), "F1", 6.4, 0.22, 0.27, 0.35);
        appendText(currentOps, "Fictional IBAN: LU00 0000 PARO DY00 1337 2276 (DO NOT WIRE)", 44.0, subPt(summaryTop, 33.5), "F1", 6.4, 0.22, 0.27, 0.35);
        appendText(currentOps, "Commercial Reg.: HRB 4294967296-SALT (Frankfurt Chamber -400m)", 44.0, subPt(summaryTop, 43.0), "F1", 6.4, 0.22, 0.27, 0.35);
        appendText(currentOps, "Tickers: LUX: EAFQ | L2: SYNRG | Lock-In: ".concat(vault.getContractLockInTerm()), 44.0, subPt(summaryTop, 52.5), "F1", 6.4, 0.22, 0.27, 0.35);
        appendText(currentOps, "Cancellation (MSA §9.4): 2400-baud fax (+47-000-DEV-NULL) on Feb 29", 44.0, subPt(summaryTop, 66.0), "F1", 6.3, 0.32, 0.37, 0.45);
        appendText(currentOps, "during a total lunar eclipse at L2 + €2.5M hand-delivered in Shaft 4B.", 44.0, subPt(summaryTop, 75.0), "F1", 6.3, 0.32, 0.37, 0.45);
        appendText(currentOps, "Signed: Dr. Heinrich von AbstractFactoryProxy & EAF-Claude-PreCrime-405B", 44.0, subPt(summaryTop, 87.0), "F1", 6.3, 0.32, 0.37, 0.45);
        appendText(currentOps, "(350°F oven preheated; 'strawberry' verified to contain zero 'p's).", 44.0, subPt(summaryTop, 96.0), "F1", 6.3, 0.32, 0.37, 0.45);

        // Stamp full company details & explicit satire disclaimer footer on every page,
        // interleaving bgOps -> watermark -> fgOps so zebra rows never cover the watermark!
        int totalPages = pageFgStreams.size();
        List<List<String>> mergedStreams = new ArrayList<>();
        List<String> watermarkOps = List.of(
                "q",
                "/GSwm gs",
                "0.87 0.82 0.84 rg",
                "BT /F2 28.5 Tf 0.8387 0.5446 -0.5446 0.8387 82 280 Tm (100% SATIRE  /  NO ACTUAL INVOICE) Tj ET",
                "BT /F2 18.5 Tf 0.8387 0.5446 -0.5446 0.8387 114 242 Tm (FICTIONAL PARODY PROJECT  -  EUR 0.00 OWED) Tj ET",
                "Q");
        for (int pageIndex = 0; pageIndex < totalPages; pageIndex = Math.incrementExact(pageIndex)) {
            List<String> fgOps = pageFgStreams.get(pageIndex);
            appendExplicitSatireFooter(fgOps, Math.incrementExact(pageIndex), totalPages);
            List<String> combined = new ArrayList<>(pageBgStreams.get(pageIndex));
            combined.addAll(watermarkOps);
            combined.addAll(fgOps);
            mergedStreams.add(combined);
        }

        return serializePdfDocument(mergedStreams, invoiceNumber);
    }

    private static List<EnterprisePdfInvoiceLineItemRecordBuilder> buildItemizedRows(
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            int effectiveVcpus,
            BigDecimal basePerVcpu,
            BigDecimal baseTotal,
            int minedBlocks) {
        List<EnterprisePdfInvoiceLineItemRecordBuilder> list = new ArrayList<>();
        list.add(new EnterprisePdfInvoiceLineItemRecordBuilder(
                "EAF-TIER-BASE",
                vault.getHighestActiveTierName().concat(" Cumulative Base License"),
                "Minimum Term: ".concat(vault.getContractLockInTerm()),
                String.format(Locale.ROOT, "%d vCPUs", effectiveVcpus),
                formatEur(basePerVcpu),
                formatEur(baseTotal)));

        if (vault.isPlatinumActive()) {
            list.add(new EnterprisePdfInvoiceLineItemRecordBuilder(
                    "EAF-GAS-POW499",
                    "Mandatory SHA-256 Proof-of-Work Blockchain Gas Flat-Rate",
                    String.format(Locale.ROOT, "Notarized %d cryptographic carry-bit blocks on-chain", minedBlocks),
                    "1 mo",
                    formatEur(BLOCKCHAIN_GAS_FEE),
                    formatEur(BLOCKCHAIN_GAS_FEE)));
        }
        if (vault.isAiHallucinationInsuranceActive()) {
            list.add(new EnterprisePdfInvoiceLineItemRecordBuilder(
                    "EAF-INS-MORAL",
                    "AI Hallucination & Halting-Problem Moral Indemnity Insurance",
                    "Covers 'Hypothetical Star Trek Novel' appeals & executive 2 + 2 = 5 synergy",
                    "1 mo",
                    formatEur(AI_INSURANCE_FEE),
                    formatEur(AI_INSURANCE_FEE)));
        }
        if (vault.isRomanNumeralsActive()) {
            list.add(new EnterprisePdfInvoiceLineItemRecordBuilder(
                    "EAF-ROMAN-SUB",
                    "Roman Numeral IP Annex Monthly Subscription (I, V, X, L, C, D, M)",
                    "Senate copyright-footer & classical numeral acquisition retainer",
                    "1 mo",
                    formatEur(ROMAN_SUB_FEE),
                    formatEur(ROMAN_SUB_FEE)));
        }
        if (vault.isNullaZeroActive()) {
            list.add(new EnterprisePdfInvoiceLineItemRecordBuilder(
                    "EAF-NULLA-SUB",
                    "Nulla-as-a-Service Monthly Retainer (Licensed Zero 'N')",
                    "Recurring enterprise subscription for the certified absence of magnitude",
                    "1 mo",
                    formatEur(NULLA_SUB_FEE),
                    formatEur(NULLA_SUB_FEE)));
        }

        int customSubSeq = 1;
        for (Map.Entry<String, BigDecimal> subEntry : billing.getRecurringSubscriptions().entrySet()) {
            list.add(new EnterprisePdfInvoiceLineItemRecordBuilder(
                    String.format(Locale.ROOT, "EAF-SUB-%03d", customSubSeq),
                    subEntry.getKey(),
                    "Active FY27 recurring precision / verification retainer",
                    "1 mo",
                    formatEur(subEntry.getValue()),
                    formatEur(subEntry.getValue())));
            customSubSeq = Math.incrementExact(customSubSeq);
        }

        Map<String, BigDecimal> groupedSums = new LinkedHashMap<>();
        Map<String, Integer> groupedCounts = new LinkedHashMap<>();
        Map<String, String> sampleDetails = new LinkedHashMap<>();
        for (BillingLineItem item : billing.getOverageItems()) {
            groupedSums.merge(item.getCategory(), item.getAmountEur(), BigDecimal::add);
            groupedCounts.merge(item.getCategory(), 1, Integer::sum);
            sampleDetails.putIfAbsent(item.getCategory(), item.getDetail());
        }

        int skuSequence = 1;
        for (Map.Entry<String, BigDecimal> entry : groupedSums.entrySet()) {
            String category = entry.getKey();
            int count = groupedCounts.get(category);
            BigDecimal lineSum = entry.getValue().setScale(2, RoundingMode.HALF_UP);
            BigDecimal avgUnit = lineSum.divide(BigDecimal.valueOf(count), 2, RoundingMode.HALF_UP);
            String detailSample = sampleDetails.getOrDefault(category, "Metered runtime telemetry event");
            list.add(new EnterprisePdfInvoiceLineItemRecordBuilder(
                    String.format(Locale.ROOT, "EAF-OVR-%03d", skuSequence),
                    category,
                    truncateAscii(detailSample, 88),
                    String.format(Locale.ROOT, "%d evt", count),
                    formatEur(avgUnit),
                    formatEur(lineSum)));
            skuSequence = Math.incrementExact(skuSequence);
        }
        return list;
    }

    private static List<String> startNewInvoicePage(
            List<List<String>> pageStreams,
            boolean firstPage,
            String invoiceNumber) {
        List<String> ops = new ArrayList<>();
        pageStreams.add(ops);

        if (firstPage) {
            appendRectFill(ops, 0.0, 833.89, 595.28, 8.0, 0.11, 0.31, 0.85);
            appendBrandEmblem(ops, 36.0, 772.0, 36.0);
            appendText(ops, LEGAL_ENTITY_NAME, 80.0, 799.0, "F2", 9.6, 0.06, 0.09, 0.16);
            appendText(ops, "Registered Seat: ".concat(REGISTERED_SEAT), 80.0, 788.0, "F1", 7.3, 0.28, 0.33, 0.41);
            appendText(ops, "Offshore Treasury: ".concat(OFFSHORE_TREASURY), 80.0, 778.5, "F1", 7.3, 0.28, 0.33, 0.41);
            appendText(ops, "Orbital Registered Agent: ".concat(ORBITAL_REGISTERED_AGENT), 80.0, 769.0, "F1", 7.3, 0.28, 0.33, 0.41);

            appendRectFillStroke(ops, 393.28, 796.0, 166.0, 15.0, 0.8, 0.99, 0.93, 0.93, 0.86, 0.15, 0.15);
            appendTextRight(ops, "SATIRICAL PROFORMA  •  NOT REAL", 552.28, 801.0, "F2", 7.2, 0.73, 0.11, 0.11);
            appendTextRight(ops, "ENTERPRISE FINOPS INVOICE", 559.28, 781.0, "F2", 12.2, 0.11, 0.31, 0.85);
            appendTextRight(ops, "Invoice No: ".concat(invoiceNumber), 559.28, 769.0, "F4", 8.0, 0.06, 0.09, 0.16);
            appendHorizontalLine(ops, 36.0, 559.28, 760.0, 1.0, 0.78, 0.83, 0.88);
        } else {
            appendRectFill(ops, 0.0, 835.89, 595.28, 6.0, 0.11, 0.31, 0.85);
            appendBrandEmblem(ops, 36.0, 792.0, 22.0);
            appendText(ops, LEGAL_ENTITY_NAME, 64.0, 805.0, "F2", 8.2, 0.06, 0.09, 0.16);
            appendText(ops, "Shaft 4B (-400m) Frankfurt Salt Mine  •  Pod 06 Luxembourg  •  Halo Station 04 (L2)", 64.0, 794.5, "F1", 6.7, 0.28, 0.33, 0.41);
            appendTextRight(ops, invoiceNumber.concat(" (Continued)"), 559.28, 805.0, "F4", 7.6, 0.06, 0.09, 0.16);
            appendTextRight(ops, "PURE SATIRE  •  NOT AN ACTUAL INVOICE", 559.28, 794.5, "F2", 6.7, 0.73, 0.11, 0.11);
            appendHorizontalLine(ops, 36.0, 559.28, 785.0, 0.8, 0.78, 0.83, 0.88);
        }
        return ops;
    }

    private static double appendTableHeader(List<String> ops, double topY) {
        double bottomY = subPt(topY, 18.0);
        appendRectFill(ops, 36.0, bottomY, 523.28, 18.0, 0.06, 0.09, 0.16);
        appendText(ops, "SKU / CLAUSE", 41.0, Double.sum(bottomY, 5.5), "F2", 7.1, 1.0, 1.0, 1.0);
        appendText(ops, "ENTERPRISE GOVERNANCE LINE ITEM & BASIS", 122.0, Double.sum(bottomY, 5.5), "F2", 7.1, 1.0, 1.0, 1.0);
        appendTextRight(ops, "QTY", 382.0, Double.sum(bottomY, 5.5), "F2", 7.1, 1.0, 1.0, 1.0);
        appendTextRight(ops, "UNIT TARIFF", 454.0, Double.sum(bottomY, 5.5), "F2", 7.1, 1.0, 1.0, 1.0);
        appendTextRight(ops, "NET AMOUNT", 554.28, Double.sum(bottomY, 5.5), "F2", 7.1, 1.0, 1.0, 1.0);
        return bottomY;
    }

    private static void appendExplicitSatireFooter(List<String> ops, int pageNum, int totalPages) {
        appendHorizontalLine(ops, 36.0, 559.28, 94.0, 0.6, 0.78, 0.83, 0.88);
        appendText(
                ops,
                LEGAL_ENTITY_NAME.concat("  •  Seat: ").concat(REGISTERED_SEAT),
                36.0,
                85.0,
                "F2",
                6.3,
                0.25,
                0.30,
                0.38);
        appendText(
                ops,
                "Offshore Treasury: ".concat(OFFSHORE_TREASURY).concat("  •  Orbital Registered Agent: ").concat(ORBITAL_REGISTERED_AGENT),
                36.0,
                76.5,
                "F1",
                6.2,
                0.30,
                0.35,
                0.43);

        appendRectFillStroke(ops, 36.0, 22.0, 523.28, 49.0, 1.1, 1.0, 0.95, 0.95, 0.78, 0.12, 0.12);
        appendText(
                ops,
                "EXPLICIT SATIRE DISCLAIMER: THIS DOCUMENT IS PURE SATIRE AND NO ACTUAL INVOICE (€0.00 OWED)",
                44.0,
                59.0,
                "F2",
                7.5,
                0.68,
                0.08,
                0.08);
        appendTextRight(
                ops,
                String.format(Locale.ROOT, "Page %d of %d", pageNum, totalPages),
                551.28,
                59.0,
                "F2",
                7.2,
                0.45,
                0.12,
                0.12);
        appendText(
                ops,
                "This PDF was generated by the satirical Enterprise Arithmetic Framework (EAF) comedy project (enterprisecorp.org).",
                44.0,
                47.5,
                "F1",
                6.8,
                0.22,
                0.10,
                0.10);
        appendText(
                ops,
                "Every company entity, salt-mine/orbital address, subscription tier, fee, IBAN, and legal clause above is 100% fictional parody.",
                44.0,
                38.0,
                "F1",
                6.8,
                0.22,
                0.10,
                0.10);
        appendText(
                ops,
                "NO real invoice, financial obligation, tax claim, SEPA direct debit, or contract is created. Please enjoy free CPU 1 + 1 in peace!",
                44.0,
                28.5,
                "F2",
                6.8,
                0.22,
                0.10,
                0.10);
    }

    private static void appendBrandEmblem(List<String> ops, double posX, double posY, double boxSize) {
        appendRectFill(ops, posX, posY, boxSize, boxSize, 0.11, 0.31, 0.85);
        double unit = BigDecimal.valueOf(boxSize)
                .divide(BigDecimal.valueOf(64), 6, RoundingMode.HALF_UP)
                .doubleValue();
        appendRectFill(ops, Double.sum(posX, mulPt(16.0, unit)), Double.sum(posY, mulPt(37.0, unit)), mulPt(32.0, unit), mulPt(5.5, unit), 1.0, 1.0, 1.0);
        appendRectFill(ops, Double.sum(posX, mulPt(16.0, unit)), Double.sum(posY, mulPt(21.0, unit)), mulPt(32.0, unit), mulPt(5.5, unit), 1.0, 1.0, 1.0);
        appendRectFill(ops, Double.sum(posX, mulPt(29.0, unit)), Double.sum(posY, mulPt(17.0, unit)), mulPt(6.0, unit), mulPt(26.0, unit), 1.0, 1.0, 1.0);
        appendRectFill(ops, Double.sum(posX, mulPt(45.0, unit)), Double.sum(posY, mulPt(45.0, unit)), mulPt(9.0, unit), mulPt(9.0, unit), 0.06, 0.73, 0.51);
    }

    private static double subPt(double minuend, double subtrahend) {
        return BigDecimal.valueOf(minuend)
                .subtract(BigDecimal.valueOf(subtrahend))
                .doubleValue();
    }

    private static double mulPt(double factorLeft, double factorRight) {
        return BigDecimal.valueOf(factorLeft)
                .multiply(BigDecimal.valueOf(factorRight))
                .doubleValue();
    }

    private static void appendMetaRow(List<String> ops, double leftX, double rowY, String label, String value) {
        appendText(ops, label, leftX, rowY, "F2", 6.7, 0.28, 0.33, 0.41);
        appendText(ops, value, Double.sum(leftX, 74.0), rowY, "F3", 6.5, 0.06, 0.09, 0.16);
    }

    private static void appendRectFill(
            List<String> ops,
            double posX,
            double posY,
            double widthVal,
            double heightVal,
            double red,
            double green,
            double blue) {
        ops.add(String.format(
                Locale.ROOT,
                "%.2f %.2f %.2f rg %.2f %.2f %.2f %.2f re f",
                red, green, blue, posX, posY, widthVal, heightVal));
    }

    private static void appendRectFillStroke(
            List<String> ops,
            double posX,
            double posY,
            double widthVal,
            double heightVal,
            double lineWidth,
            double fillRed,
            double fillGreen,
            double fillBlue,
            double strokeRed,
            double strokeGreen,
            double strokeBlue) {
        ops.add(String.format(
                Locale.ROOT,
                "%.2f w %.2f %.2f %.2f rg %.2f %.2f %.2f RG %.2f %.2f %.2f %.2f re B",
                lineWidth, fillRed, fillGreen, fillBlue, strokeRed, strokeGreen, strokeBlue, posX, posY, widthVal, heightVal));
    }

    private static void appendHorizontalLine(
            List<String> ops,
            double startX,
            double endX,
            double posY,
            double lineWidth,
            double red,
            double green,
            double blue) {
        ops.add(String.format(
                Locale.ROOT,
                "%.2f w %.2f %.2f %.2f RG %.2f %.2f m %.2f %.2f l S",
                lineWidth, red, green, blue, startX, posY, endX, posY));
    }

    private static void appendText(
            List<String> ops,
            String rawText,
            double posX,
            double posY,
            String fontKey,
            double fontSize,
            double red,
            double green,
            double blue) {
        ops.add(String.format(
                Locale.ROOT,
                "BT /%s %.2f Tf %.2f %.2f %.2f rg 1 0 0 1 %.2f %.2f Tm (%s) Tj ET",
                fontKey, fontSize, red, green, blue, posX, posY, escapePdfWinAnsi(rawText)));
    }

    private static void appendTextRight(
            List<String> ops,
            String rawText,
            double rightEdgeX,
            double posY,
            String fontKey,
            double fontSize,
            double red,
            double green,
            double blue) {
        double widthEstimate = estimateWidthPoints(rawText, fontKey, fontSize);
        appendText(ops, rawText, subPt(rightEdgeX, widthEstimate), posY, fontKey, fontSize, red, green, blue);
    }

    private static double estimateWidthPoints(String rawText, String fontKey, double fontSize) {
        String normalized = normalizeCharacters(rawText);
        if (fontKey.equals("F3") || fontKey.equals("F4")) {
            return BigDecimal.valueOf(normalized.length())
                    .multiply(BigDecimal.valueOf(fontSize))
                    .multiply(new BigDecimal("0.60"))
                    .doubleValue();
        }
        BigDecimal emTotal = BigDecimal.ZERO;
        BigDecimal narrowEm = fontKey.equals("F2") ? new BigDecimal("0.31") : new BigDecimal("0.28");
        BigDecimal upperEm = fontKey.equals("F2") ? new BigDecimal("0.70") : new BigDecimal("0.66");
        BigDecimal regularEm = fontKey.equals("F2") ? new BigDecimal("0.58") : new BigDecimal("0.54");
        for (int index = 0; index < normalized.length(); index = Math.incrementExact(index)) {
            char currentChar = normalized.charAt(index);
            if ("il.,:;|!I'\"` ()[]".indexOf(currentChar) >= 0) {
                emTotal = emTotal.add(narrowEm);
            } else if (currentChar >= 'A' && currentChar <= 'Z') {
                emTotal = emTotal.add(upperEm);
            } else {
                emTotal = emTotal.add(regularEm);
            }
        }
        return emTotal.multiply(BigDecimal.valueOf(fontSize)).doubleValue();
    }

    private static String normalizeCharacters(String rawText) {
        if (rawText == null) {
            return "";
        }
        return rawText
                .replace("\u2192", "->")
                .replace("\u2265", ">=")
                .replace("\u2264", "<=");
    }

    private static String escapePdfWinAnsi(String rawText) {
        String cleaned = normalizeCharacters(rawText);
        StringBuilder encoded = new StringBuilder();
        for (int index = 0; index < cleaned.length(); index = Math.incrementExact(index)) {
            char ch = cleaned.charAt(index);
            if (ch == '\\') {
                encoded.append("\\\\");
            } else if (ch == '(') {
                encoded.append("\\(");
            } else if (ch == ')') {
                encoded.append("\\)");
            } else if (ch >= 0x20 && ch <= 0x7E) {
                encoded.append(ch);
            } else if (ch == '\u20AC') {
                encoded.append("\\200");
            } else if (ch == '\u2022') {
                encoded.append("\\225");
            } else if (ch == '\u2013') {
                encoded.append("\\226");
            } else if (ch == '\u2014') {
                encoded.append("\\227");
            } else if (ch >= 0xA0 && ch <= 0xFF) {
                encoded.append(String.format(Locale.ROOT, "\\%03o", (int) ch));
            }
        }
        return encoded.toString();
    }

    private static List<String> wrapText(String rawText, int maxCharsPerLine) {
        String cleaned = normalizeCharacters(rawText).trim();
        List<String> lines = new ArrayList<>();
        if (cleaned.isEmpty()) {
            lines.add("");
            return lines;
        }
        String[] words = cleaned.split("\\s+");
        StringBuilder currentLine = new StringBuilder();
        for (String word : words) {
            int candidateLength = currentLine.isEmpty()
                    ? word.length()
                    : Math.addExact(Math.addExact(currentLine.length(), 1), word.length());
            if (candidateLength <= maxCharsPerLine) {
                if (!currentLine.isEmpty()) {
                    currentLine.append(' ');
                }
                currentLine.append(word);
            } else {
                if (!currentLine.isEmpty()) {
                    lines.add(currentLine.toString());
                    currentLine.setLength(0);
                }
                currentLine.append(truncateAscii(word, maxCharsPerLine));
            }
        }
        if (!currentLine.isEmpty()) {
            lines.add(currentLine.toString());
        }
        return lines;
    }

    private static String truncateAscii(String input, int maxChars) {
        if (input == null || input.length() <= maxChars) {
            return input == null ? "" : input;
        }
        return input.substring(0, Math.subtractExact(maxChars, 3)).concat("...");
    }

    private static String formatEur(BigDecimal amount) {
        return String.format(Locale.US, "€%,.2f", amount.setScale(2, RoundingMode.HALF_UP));
    }

    private static byte[] serializePdfDocument(List<List<String>> pageStreams, String invoiceNumber) {
        List<String> objects = new ArrayList<>();
        objects.add(""); // index 0 placeholder
        objects.add("<< /Type /Catalog /Pages 2 0 R >>");
        objects.add(""); // index 2 Pages placeholder
        objects.add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
        objects.add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
        objects.add("<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>");
        objects.add("<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>");
        objects.add("<< /Type /ExtGState /BM /Multiply >>");

        List<String> kidsRefs = new ArrayList<>();
        for (int idx = 0; idx < pageStreams.size(); idx = Math.incrementExact(idx)) {
            int pageObjectId = objects.size();
            int streamObjectId = Math.incrementExact(pageObjectId);
            kidsRefs.add(String.format(Locale.ROOT, "%d 0 R", pageObjectId));

            String streamBody = String.join("\n", pageStreams.get(idx)).concat("\n");
            objects.add(String.format(
                    Locale.ROOT,
                    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> /ExtGState << /GSwm 7 0 R >> >> /Contents %d 0 R >>",
                    streamObjectId));
            objects.add(String.format(
                    Locale.ROOT,
                    "<< /Length %d >>\nstream\n%sendstream",
                    streamBody.length(),
                    streamBody));
        }

        objects.set(
                2,
                String.format(
                        Locale.ROOT,
                        "<< /Type /Pages /Kids [%s] /Count %d >>",
                        String.join(" ", kidsRefs),
                        pageStreams.size()));

        int infoObjectId = objects.size();
        objects.add(String.format(
                Locale.ROOT,
                "<< /Title ([SATIRE / NOT A REAL INVOICE] %s - EnterpriseCorp Parody) /Author (EnterpriseCorp Satire Project) /Subject (Pure Satire and No Actual Invoice) >>",
                escapePdfWinAnsi(invoiceNumber)));

        StringBuilder pdfBuilder = new StringBuilder("%PDF-1.4\n");
        List<Integer> byteOffsets = new ArrayList<>();
        byteOffsets.add(0);

        for (int objId = 1; objId < objects.size(); objId = Math.incrementExact(objId)) {
            byteOffsets.add(pdfBuilder.length());
            pdfBuilder.append(String.format(Locale.ROOT, "%d 0 obj\n%s\nendobj\n", objId, objects.get(objId)));
        }

        int xrefStart = pdfBuilder.length();
        pdfBuilder.append(String.format(Locale.ROOT, "xref\n0 %d\n0000000000 65535 f \n", objects.size()));
        for (int objId = 1; objId < objects.size(); objId = Math.incrementExact(objId)) {
            pdfBuilder.append(String.format(Locale.ROOT, "%010d 00000 n \n", byteOffsets.get(objId)));
        }
        pdfBuilder.append(String.format(
                Locale.ROOT,
                "trailer\n<< /Size %d /Root 1 0 R /Info %d 0 R >>\nstartxref\n%d\n%%%%EOF\n",
                objects.size(),
                infoObjectId,
                xrefStart));

        return pdfBuilder.toString().getBytes(StandardCharsets.US_ASCII);
    }

    private static final class EnterprisePdfInvoiceLineItemRecordBuilder {
        private final String sku;
        private final String title;
        private final String detail;
        private final String qtyText;
        private final String unitText;
        private final String amountText;

        private EnterprisePdfInvoiceLineItemRecordBuilder(
                String sku,
                String title,
                String detail,
                String qtyText,
                String unitText,
                String amountText) {
            this.sku = sku;
            this.title = title;
            this.detail = detail;
            this.qtyText = qtyText;
            this.unitText = unitText;
            this.amountText = amountText;
        }
    }
}
