package com.enterprisecorp.eaf.gc;

import com.enterprisecorp.eaf.ast.OperandLeaf;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import java.lang.management.GarbageCollectorMXBean;
import java.lang.management.ManagementFactory;
import java.lang.ref.Cleaner;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.AtomicReference;

// =================================================================================================
// MANAGED OBJECT DISPOSAL AS A SERVICE (MODaaS) - REAL JVM GARBAGE COLLECTION ROYALTY SUBSYSTEM
// =================================================================================================
// Implements CHANGELOG [0.3.1-GARBAGE-COLLECTION-ROYALTIES] (1996-01-23) in pure standard Java
// without modifying the HotSpot JVM by hooking directly into java.lang.ref.Cleaner (phantom
// reachability) and java.lang.management.GarbageCollectorMXBean telemetry!
//
// Pattern alignment across Singleton, Factory, AbstractFactory, Builder, Prototype, Adapter,
// Bridge, Composite, Decorator, Facade, Flyweight, Proxy, ChainOfResponsibility, Command,
// Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, TemplateMethod, Visitor.
// =================================================================================================
public class EnterpriseManagedObjectDisposalCleanerObserverFacade {
    public static final BigDecimal MODAAS_GARBAGE_COLLECTED_INTEGER_FEE_EUR = new BigDecimal("0.49");
    public static final BigDecimal UNAUTHORIZED_ASSET_DISPOSAL_SURCHARGE_EUR = new BigDecimal("14.90");
    public static final BigDecimal DECOMMISSIONING_TICKET_FILING_FEE_EUR = new BigDecimal("1.90");

    private static final Cleaner SHARED_MODAAS_CLEANER_DAEMON = Cleaner.create(cleanupRunnable -> {
        Thread auditorThread = new Thread(cleanupRunnable, "EAF-MODaaS-JVM-GC-Royalty-Auditor");
        auditorThread.setDaemon(true);
        return auditorThread;
    });

    private final EnterpriseLicenseVault licenseVault;
    private final FinOpsBillingLedger billingLedger;
    private final Object reclamationMonitor = new Object();

    private final AtomicLong assetSerialSequence = new AtomicLong(0L);
    private final AtomicInteger totalTrackedAllocationsCount = new AtomicInteger(0);
    private final AtomicInteger currentlyLiveTrackedCount = new AtomicInteger(0);
    private final AtomicInteger totalGarbageCollectedCount = new AtomicInteger(0);
    private final AtomicInteger authorizedTicketedDisposalCount = new AtomicInteger(0);
    private final AtomicInteger unauthorizedDisposalCount = new AtomicInteger(0);

    private final AtomicReference<BigDecimal> totalDisposalRoyaltiesEur = new AtomicReference<>(BigDecimal.ZERO);
    private final AtomicReference<BigDecimal> totalUnauthorizedSurchargesEur = new AtomicReference<>(BigDecimal.ZERO);
    private final AtomicBoolean automaticAstOperandTrackingActive = new AtomicBoolean(false);
    private final AtomicReference<String> blanketAstDecommissioningTicket = new AtomicReference<>(null);
    private final List<String> disposalAuditEvents = Collections.synchronizedList(new ArrayList<>());

    public EnterpriseManagedObjectDisposalCleanerObserverFacade(
            EnterpriseLicenseVault licenseVault,
            FinOpsBillingLedger billingLedger) {
        this.licenseVault = Objects.requireNonNull(licenseVault, "EnterpriseLicenseVault is required");
        this.billingLedger = Objects.requireNonNull(billingLedger, "FinOpsBillingLedger is required");
    }

    public void enableAutomaticAstOperandTracking() {
        this.automaticAstOperandTrackingActive.set(true);
    }

    public void disableAutomaticAstOperandTracking() {
        this.automaticAstOperandTrackingActive.set(false);
    }

    public boolean isAutomaticAstOperandTrackingActive() {
        return automaticAstOperandTrackingActive.get();
    }

    public void activateBlanketAstDecommissioningTicket(String ticketIdentifier) {
        String normalizedTicket = validateDecommissioningTicketIdentifier(ticketIdentifier);
        blanketAstDecommissioningTicket.set(normalizedTicket);
        billingLedger.recordCharge(
                "MODaaS ITIL Decommissioning Ticket Filing Fee",
                DECOMMISSIONING_TICKET_FILING_FEE_EUR,
                "Blanket AST operand decommissioning ticket ".concat(normalizedTicket));
    }

    public void clearBlanketAstDecommissioningTicket() {
        blanketAstDecommissioningTicket.set(null);
    }

    public EnterpriseDisposableIntegerAssetProxyDecorator allocateManagedIntegerAsset(
            int numericPayload,
            String businessContextLabel) {
        String resolvedContext = (businessContextLabel == null || businessContextLabel.isBlank())
                ? "ManagedHeapInteger"
                : businessContextLabel.trim();
        String assetTag = nextAssetSerialTag();
        EnterprisePhantomCleanupComplianceStateObserver phantomState =
                new EnterprisePhantomCleanupComplianceStateObserver(
                        assetTag,
                        numericPayload,
                        resolvedContext,
                        this);
        EnterpriseDisposableIntegerAssetProxyDecorator assetWrapper =
                new EnterpriseDisposableIntegerAssetProxyDecorator(
                        assetTag,
                        numericPayload,
                        resolvedContext,
                        phantomState);
        totalTrackedAllocationsCount.incrementAndGet();
        currentlyLiveTrackedCount.incrementAndGet();
        SHARED_MODAAS_CLEANER_DAEMON.register(assetWrapper, phantomState);
        return assetWrapper;
    }

    public String registerAstOperandForDisposalRoyalties(OperandLeaf operandLeaf, int numericPayload) {
        Objects.requireNonNull(operandLeaf, "OperandLeaf cannot be null");
        String assetTag = nextAssetSerialTag();
        EnterprisePhantomCleanupComplianceStateObserver phantomState =
                new EnterprisePhantomCleanupComplianceStateObserver(
                        assetTag,
                        numericPayload,
                        "AST-OperandLeaf",
                        this);
        String preApprovedTicket = blanketAstDecommissioningTicket.get();
        if (preApprovedTicket != null) {
            phantomState.markDecommissioningApproved(preApprovedTicket);
        }
        totalTrackedAllocationsCount.incrementAndGet();
        currentlyLiveTrackedCount.incrementAndGet();
        SHARED_MODAAS_CLEANER_DAEMON.register(operandLeaf, phantomState);
        return assetTag;
    }

    public void approveDecommissioningTicket(
            EnterpriseDisposableIntegerAssetProxyDecorator managedAsset,
            String ticketIdentifier) {
        Objects.requireNonNull(managedAsset, "Managed integer asset is required");
        String normalizedTicket = validateDecommissioningTicketIdentifier(ticketIdentifier);
        boolean newlyApproved = managedAsset.approveDecommissioning(normalizedTicket);
        if (newlyApproved) {
            billingLedger.recordCharge(
                    "MODaaS ITIL Decommissioning Ticket Filing Fee",
                    DECOMMISSIONING_TICKET_FILING_FEE_EUR,
                    String.format(
                            Locale.ROOT,
                            "Approved decommissioning ticket %s for %s (value=%d)",
                            normalizedTicket,
                            managedAsset.getAssetSerialTag(),
                            managedAsset.getNumericPayload()));
        }
    }

    public EnterpriseGarbageCollectionAuditReportFacade triggerAuthorizedJvmGarbageCollectionSweep(
            int expectedMinimumReclaimedDelta,
            long maxWaitMillis) {
        if (!licenseVault.isTitaniumActive()) {
            throw new SecurityException(
                    "Unauthorized System.gc() invocation! Per EnterpriseCorp's 1996 complaint to Sun Microsystems, "
                            .concat("explicit JVM garbage collection requires a Titanium Environmental Disposal License (--tier TITANIUM or higher)."));
        }

        int baselineCollected = totalGarbageCollectedCount.get();
        int minimumDelta = Math.max(0, expectedMinimumReclaimedDelta);
        int targetCollected = Math.addExact(baselineCollected, minimumDelta);
        long boundedTimeoutMillis = Math.max(50L, maxWaitMillis);
        long startMillis = System.currentTimeMillis();
        long deadlineMillis = Math.addExact(startMillis, boundedTimeoutMillis);

        int sweepCycle = 0;
        while (System.currentTimeMillis() < deadlineMillis) {
            System.gc();
            synchronized (reclamationMonitor) {
                if (totalGarbageCollectedCount.get() >= targetCollected && sweepCycle >= 1) {
                    break;
                }
                try {
                    reclamationMonitor.wait(25L);
                } catch (InterruptedException interrupted) {
                    Thread.currentThread().interrupt();
                    break;
                }
            }
            sweepCycle = Math.incrementExact(sweepCycle);
            if (totalGarbageCollectedCount.get() >= targetCollected) {
                break;
            }
        }

        int reclaimedThisSweep = Math.subtractExact(totalGarbageCollectedCount.get(), baselineCollected);
        return snapshotAuditReport(reclaimedThisSweep);
    }

    public EnterpriseGarbageCollectionAuditReportFacade snapshotAuditReport(int reclaimedDuringLatestSweep) {
        List<String> eventSnapshot;
        synchronized (disposalAuditEvents) {
            eventSnapshot = List.copyOf(disposalAuditEvents);
        }
        return new EnterpriseGarbageCollectionAuditReportFacade(
                totalTrackedAllocationsCount.get(),
                Math.max(0, currentlyLiveTrackedCount.get()),
                totalGarbageCollectedCount.get(),
                reclaimedDuringLatestSweep,
                authorizedTicketedDisposalCount.get(),
                unauthorizedDisposalCount.get(),
                totalDisposalRoyaltiesEur.get(),
                totalUnauthorizedSurchargesEur.get(),
                queryLiveHotSpotGarbageCollectorTelemetry(),
                eventSnapshot);
    }

    private void onPhantomObjectGarbageCollected(
            String assetTag,
            int numericPayload,
            String originLabel,
            boolean ticketApproved,
            String ticketReference) {
        billingLedger.recordCharge(
                "MODaaS Managed Object Disposal Royalty",
                MODAAS_GARBAGE_COLLECTED_INTEGER_FEE_EUR,
                String.format(
                        Locale.ROOT,
                        "JVM GC reclaimed %s (%s, value=%d) via java.lang.ref.Cleaner",
                        assetTag,
                        originLabel,
                        numericPayload));
        accumulateAtomicAmount(totalDisposalRoyaltiesEur, MODAAS_GARBAGE_COLLECTED_INTEGER_FEE_EUR);

        if (ticketApproved) {
            authorizedTicketedDisposalCount.incrementAndGet();
            disposalAuditEvents.add(String.format(
                    Locale.ROOT,
                    "[MODAAS-GC-CLEAN] %s (%s, value=%d) reclaimed by JVM GC with ticket %s -> Billed €0.49",
                    assetTag,
                    originLabel,
                    numericPayload,
                    ticketReference));
        } else {
            unauthorizedDisposalCount.incrementAndGet();
            billingLedger.recordCharge(
                    "MODaaS Unauthorized Asset Disposal Surcharge",
                    UNAUTHORIZED_ASSET_DISPOSAL_SURCHARGE_EUR,
                    String.format(
                            Locale.ROOT,
                            "Unreachable without approved decommissioning ticket: %s (%s, value=%d)",
                            assetTag,
                            originLabel,
                            numericPayload));
            accumulateAtomicAmount(totalUnauthorizedSurchargesEur, UNAUTHORIZED_ASSET_DISPOSAL_SURCHARGE_EUR);
            disposalAuditEvents.add(String.format(
                    Locale.ROOT,
                    "[MODAAS-GC-SURCHARGE] %s (%s, value=%d) became unreachable WITHOUT decommissioning ticket -> Billed €0.49 + €14.90 surcharge!",
                    assetTag,
                    originLabel,
                    numericPayload));
        }

        currentlyLiveTrackedCount.decrementAndGet();
        totalGarbageCollectedCount.incrementAndGet();

        synchronized (reclamationMonitor) {
            reclamationMonitor.notifyAll();
        }
    }

    private static void accumulateAtomicAmount(AtomicReference<BigDecimal> accumulator, BigDecimal deltaAmount) {
        while (true) {
            BigDecimal currentVal = accumulator.get();
            BigDecimal updatedVal = currentVal.add(deltaAmount);
            if (accumulator.compareAndSet(currentVal, updatedVal)) {
                return;
            }
        }
    }

    private String nextAssetSerialTag() {
        long serialNumber = assetSerialSequence.incrementAndGet();
        return String.format(Locale.ROOT, "MODAAS-INT-%05d", serialNumber);
    }

    private static String validateDecommissioningTicketIdentifier(String ticketIdentifier) {
        if (ticketIdentifier == null || ticketIdentifier.isBlank()) {
            throw new IllegalArgumentException(
                    "MODaaS decommissioning requires a non-empty ITIL ticket ID (e.g., ITIL-DECOMM-1996-0042).");
        }
        return ticketIdentifier.trim();
    }

    public static String queryLiveHotSpotGarbageCollectorTelemetry() {
        List<GarbageCollectorMXBean> gcBeans = ManagementFactory.getGarbageCollectorMXBeans();
        if (gcBeans.isEmpty()) {
            return "Standard JVM Cleaner Queue (no JMX collector beans exposed)";
        }
        List<String> collectorSummaries = new ArrayList<>();
        for (GarbageCollectorMXBean gcBean : gcBeans) {
            long count = Math.max(0L, gcBean.getCollectionCount());
            long timeMs = Math.max(0L, gcBean.getCollectionTime());
            collectorSummaries.add(String.format(
                    Locale.ROOT,
                    "%s [collections=%d, time=%dms]",
                    gcBean.getName(),
                    count,
                    timeMs));
        }
        return String.join(" | ", collectorSummaries);
    }

    // Holds ZERO back-reference to the tracked heap object so PhantomCleanable fires immediately
    // when the tracked integer becomes unreachable on the HotSpot heap!
    private static final class EnterprisePhantomCleanupComplianceStateObserver implements Runnable {
        private final String assetTag;
        private final int numericPayload;
        private final String originLabel;
        private final EnterpriseManagedObjectDisposalCleanerObserverFacade ownerFacade;
        private final AtomicBoolean decommissioningApproved = new AtomicBoolean(false);
        private final AtomicReference<String> approvedTicketId = new AtomicReference<>("NONE");

        private EnterprisePhantomCleanupComplianceStateObserver(
                String assetTag,
                int numericPayload,
                String originLabel,
                EnterpriseManagedObjectDisposalCleanerObserverFacade ownerFacade) {
            this.assetTag = assetTag;
            this.numericPayload = numericPayload;
            this.originLabel = originLabel;
            this.ownerFacade = ownerFacade;
        }

        private boolean markDecommissioningApproved(String ticketId) {
            boolean changed = decommissioningApproved.compareAndSet(false, true);
            if (changed) {
                approvedTicketId.set(ticketId);
            }
            return changed;
        }

        private boolean isDecommissioningApproved() {
            return decommissioningApproved.get();
        }

        private String getApprovedTicketId() {
            return approvedTicketId.get();
        }

        @Override
        public void run() {
            ownerFacade.onPhantomObjectGarbageCollected(
                    assetTag,
                    numericPayload,
                    originLabel,
                    decommissioningApproved.get(),
                    approvedTicketId.get());
        }
    }

    public static final class EnterpriseDisposableIntegerAssetProxyDecorator {
        private final String assetSerialTag;
        private final int numericPayload;
        private final String businessContextLabel;
        private final EnterprisePhantomCleanupComplianceStateObserver phantomCleanupState;

        private EnterpriseDisposableIntegerAssetProxyDecorator(
                String assetSerialTag,
                int numericPayload,
                String businessContextLabel,
                EnterprisePhantomCleanupComplianceStateObserver phantomCleanupState) {
            this.assetSerialTag = assetSerialTag;
            this.numericPayload = numericPayload;
            this.businessContextLabel = businessContextLabel;
            this.phantomCleanupState = phantomCleanupState;
        }

        public String getAssetSerialTag() {
            return assetSerialTag;
        }

        public int getNumericPayload() {
            return numericPayload;
        }

        public String getBusinessContextLabel() {
            return businessContextLabel;
        }

        public boolean isDecommissioningApproved() {
            return phantomCleanupState.isDecommissioningApproved();
        }

        public String getApprovedTicketIdentifier() {
            return phantomCleanupState.getApprovedTicketId();
        }

        private boolean approveDecommissioning(String normalizedTicket) {
            return phantomCleanupState.markDecommissioningApproved(normalizedTicket);
        }
    }

    public record EnterpriseGarbageCollectionAuditReportFacade(
            int totalTrackedAllocations,
            int currentlyLiveReachableIntegers,
            int totalGarbageCollectedIntegers,
            int reclaimedDuringLatestSweep,
            int authorizedTicketedDisposals,
            int unauthorizedUnticketedDisposals,
            BigDecimal totalDisposalRoyaltiesEur,
            BigDecimal totalUnauthorizedSurchargesEur,
            String jvmGarbageCollectorTelemetry,
            List<String> auditEvents) {

        public BigDecimal totalModaasChargesBilledEur() {
            return totalDisposalRoyaltiesEur.add(totalUnauthorizedSurchargesEur);
        }

        public void printModaasTelemetryReport() {
            System.out.println("\n╔═══════════════════════════════════════════════════════════════════════════╗");
            System.out.println("║   MODaaS™ MANAGED OBJECT DISPOSAL AS A SERVICE (JVM GC ROYALTY REPORT)    ║");
            System.out.println("╠═══════════════════════════════════════════════════════════════════════════╣");
            System.out.println("║ Mechanism : java.lang.ref.Cleaner (Phantom-Reachable HotSpot GC Hook)     ║");
            System.out.printf(Locale.ROOT, "║ JVM GC    : %-61s ║%n", truncateForBox(jvmGarbageCollectorTelemetry, 61));
            System.out.println("╠───────────────────────────────────────────────────────────────────────────╣");
            System.out.printf(Locale.ROOT, "║ Tracked Integer Heap Allocations       : %32d ║%n", totalTrackedAllocations);
            System.out.printf(Locale.ROOT, "║ Still Strongly Reachable on JVM Heap   : %32d ║%n", currentlyLiveReachableIntegers);
            System.out.printf(Locale.ROOT, "║ Garbage-Collected Integers (€0.49/ea)  : %32d ║%n", totalGarbageCollectedIntegers);
            System.out.printf(Locale.ROOT, "║   - Approved Decommissioning Tickets   : %32d ║%n", authorizedTicketedDisposals);
            System.out.printf(Locale.ROOT, "║   - Unauthorized Disposals (€14.90/ea) : %32d ║%n", unauthorizedUnticketedDisposals);
            System.out.printf(Locale.ROOT, "║ MODaaS Disposal Royalties Billed       : %32s ║%n",
                    "€".concat(totalDisposalRoyaltiesEur.toPlainString()));
            System.out.printf(Locale.ROOT, "║ Unauthorized Disposal Surcharges       : %32s ║%n",
                    "€".concat(totalUnauthorizedSurchargesEur.toPlainString()));
            System.out.println("╠─── Recent Phantom-Reachable JVM GC Audit Events ──────────────────────────╣");
            if (auditEvents.isEmpty()) {
                System.out.printf(Locale.ROOT, "║ %-73s ║%n", "No unreachable integers reclaimed by JVM Garbage Collector yet.");
            } else {
                int startIdx = Math.max(0, Math.subtractExact(auditEvents.size(), 8));
                for (int idx = startIdx; idx < auditEvents.size(); idx = Math.incrementExact(idx)) {
                    System.out.printf(Locale.ROOT, "║ %-73s ║%n", truncateForBox(auditEvents.get(idx), 73));
                }
            }
            System.out.println("╚═══════════════════════════════════════════════════════════════════════════╝");
        }

        private static String truncateForBox(String text, int maxWidth) {
            if (text == null) {
                return "";
            }
            if (text.length() <= maxWidth) {
                return text;
            }
            return text.substring(0, Math.subtractExact(maxWidth, 3)).concat("...");
        }
    }
}
