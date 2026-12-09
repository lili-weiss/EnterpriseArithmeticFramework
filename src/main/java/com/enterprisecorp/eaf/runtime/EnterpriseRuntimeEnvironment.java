package com.enterprisecorp.eaf.runtime;

import com.enterprisecorp.eaf.ai.AiSmartContractAuditorInterceptor;
import com.enterprisecorp.eaf.ai.EnterpriseMultiAgentConsensusOrchestratorMediator;
import com.enterprisecorp.eaf.ast.*;
import com.enterprisecorp.eaf.audit.*;
import com.enterprisecorp.eaf.brainfuck.BrainfuckExecutionResult;
import com.enterprisecorp.eaf.brainfuck.EnterpriseBrainfuckInterpreter;
import com.enterprisecorp.eaf.consensus.PbftRadiationHardenedConsensusCluster;
import com.enterprisecorp.eaf.consent.PreExistenceConsentResolutionAbstractFactory;
import com.enterprisecorp.eaf.floatingpoint.EnterpriseFloatingPointCarbonGovernanceCoordinator;
import com.enterprisecorp.eaf.gc.EnterpriseManagedObjectDisposalCleanerObserverFacade;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.quantum.QuantumSuperpositionSignalException;
import com.enterprisecorp.eaf.roman.EnterpriseRomanNumeralLicensingAdapterFacade;
import com.enterprisecorp.eaf.security.MtlsCertificateAuthority;
import com.enterprisecorp.eaf.security.MtlsGrpcClientStub;
import com.enterprisecorp.eaf.security.MtlsGrpcMicroserviceNode;
import com.enterprisecorp.eaf.state.*;
import com.enterprisecorp.eaf.verification.EnterpriseFormalVerificationProofStrategyFacade;
import java.math.BigDecimal;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionException;
import java.util.concurrent.ExecutionException;

public class EnterpriseRuntimeEnvironment {
    public final EnterpriseLicenseVault vault;
    public final FinOpsBillingLedger billing;
    public final CalculationExecutionContext context;
    public final ArithmeticBlockchainLedger ledger;
    public final ConsoleAuditLoggerObserver consoleLogger;
    public final BlockchainAuditObserver blockchainObserver;
    public final PbftRadiationHardenedConsensusCluster pbftCluster;
    public final MtlsCertificateAuthority internalCa;
    public final MtlsGrpcMicroserviceNode grpcServerNode;
    public final MtlsGrpcClientStub grpcClient;
    public final AiSmartContractAuditorInterceptor aiAuditor;
    public final UnifiedEnterpriseMathFactory factory;
    public final StatefulCalculationEngine statefulEngine;
    public final CalculationHistoryCaretaker caretaker;
    public final CalculationInvoker invoker;
    public final EnterpriseDistributedRedisCache distributedCache;
    public final EnterpriseBrainfuckInterpreter brainfuckInterpreter;
    public final PreExistenceConsentResolutionAbstractFactory consentFactory;
    public final EnterpriseFormalVerificationProofStrategyFacade formalVerification;
    public final EnterpriseFloatingPointCarbonGovernanceCoordinator floatingPointAndCarbon;
    public final EnterpriseMultiAgentConsensusOrchestratorMediator multiAgentDebateCouncil;
    public final EnterpriseManagedObjectDisposalCleanerObserverFacade modaasCleaner;

    private MathNode lastProxiedExpression;

    public EnterpriseRuntimeEnvironment(int powDifficulty, boolean verboseLogs) {
        this.vault = new EnterpriseLicenseVault();
        this.billing = new FinOpsBillingLedger();
        this.context = new CalculationExecutionContext();
        this.ledger = new ArithmeticBlockchainLedger(powDifficulty, vault);

        this.consoleLogger = new ConsoleAuditLoggerObserver(verboseLogs);
        this.blockchainObserver = new BlockchainAuditObserver(ledger, vault, verboseLogs);

        this.context.registerObserver(consoleLogger);
        this.context.registerObserver(blockchainObserver);

        this.pbftCluster = new PbftRadiationHardenedConsensusCluster(context, vault, billing);
        this.internalCa = new MtlsCertificateAuthority();
        this.grpcServerNode = new MtlsGrpcMicroserviceNode(internalCa, context, vault, billing, pbftCluster);
        this.grpcServerNode.start();
        this.grpcClient = new MtlsGrpcClientStub(internalCa, grpcServerNode, vault);
        this.aiAuditor = grpcServerNode.getAiAuditor();

        this.distributedCache = new EnterpriseDistributedRedisCache();
        this.factory = new UnifiedEnterpriseMathFactory(context, vault, billing, grpcClient, distributedCache);
        this.statefulEngine = new StatefulCalculationEngine(context, vault);
        this.caretaker = new CalculationHistoryCaretaker(context);
        this.invoker = new CalculationInvoker();
        this.brainfuckInterpreter = new EnterpriseBrainfuckInterpreter(
                vault, billing, context, factory, aiAuditor
        );
        this.consentFactory = new PreExistenceConsentResolutionAbstractFactory(billing);
        this.formalVerification = new EnterpriseFormalVerificationProofStrategyFacade(billing);
        this.floatingPointAndCarbon = new EnterpriseFloatingPointCarbonGovernanceCoordinator(billing);
        this.multiAgentDebateCouncil = new EnterpriseMultiAgentConsensusOrchestratorMediator(billing);
        this.modaasCleaner = new EnterpriseManagedObjectDisposalCleanerObserverFacade(vault, billing);
        this.factory.attachModaasCleanerObserver(this.modaasCleaner);
    }

    public int evaluateViaBuilderDemo() throws ExecutionException, InterruptedException {
        ExpressionTreeBuilder builder = new StandardExpressionTreeBuilder(factory, vault);
        MathNode tree = builder
                .withInitialOperand(1)
                .addOperand(1)
                .addOperand(1)
                .build();
        MathNode proxied = factory.wrapInCachingProxy(tree, "1+1+1");
        this.lastProxiedExpression = proxied;
        CalculationCommand cmd = new EvaluateExpressionCommand(proxied, new EvaluationVisitor(), context);
        return CompletableFuture.supplyAsync(() -> invoker.executeCommand(cmd)).get();
    }

    public int evaluateStatefulChainedSubtractionDemo() throws ExecutionException, InterruptedException {
        statefulEngine.resetForNewTransaction();
        ExpressionTreeBuilder builder = new StandardExpressionTreeBuilder(factory, vault);
        MathNode addTree = builder.withInitialOperand(1).addOperand(2).build();
        MathNode proxied = factory.wrapInCachingProxy(addTree, "1+2");

        CalculationCommand addCmd = new EvaluateExpressionCommand(proxied, new EvaluationVisitor(), context);
        int baseResult = CompletableFuture.supplyAsync(() -> invoker.executeCommand(addCmd)).get();

        statefulEngine.commitResult(baseResult);
        caretaker.saveSnapshot(statefulEngine.createMemento());

        CalculationCommand firstSub = new StatefulSubtractionCommand(
                statefulEngine, caretaker, 1, factory.createSubtractionStrategy()
        );
        invoker.executeCommand(firstSub);

        CalculationCommand chainedSub = new StatefulSubtractionCommand(
                statefulEngine, caretaker, 1, factory.createSubtractionStrategy()
        );
        return invoker.executeCommand(chainedSub);
    }

    public EvaluationOutcome evaluateExpression(String rawExpression) throws ExecutionException, InterruptedException {
        if (vault.isPlutoniumMultiverseActive()) {
            considerExpression(rawExpression);
        }
        EnterpriseExpressionCompiler compiler = new EnterpriseExpressionCompiler(factory, vault, billing);
        MathNode astRoot = compiler.compile(rawExpression);
        MathNode decoratedRoot = new HeisenbergUncertaintyDecorator(astRoot, context, billing);
        MathNode proxiedRoot = factory.wrapInCachingProxy(decoratedRoot, rawExpression.replaceAll("\\s+", ""));
        this.lastProxiedExpression = proxiedRoot;

        try {
            CalculationCommand command = new EvaluateExpressionCommand(proxiedRoot, new EvaluationVisitor(), context);
            int result = CompletableFuture.supplyAsync(() -> {
                try {
                    return invoker.executeCommand(command);
                } catch (QuantumSuperpositionSignalException qSignal) {
                    throw new CompletionException(qSignal);
                }
            }).get();

            statefulEngine.recordArbitraryEvaluation(result);
            caretaker.saveSnapshot(statefulEngine.createMemento());
            return EvaluationOutcome.classical(result);
        } catch (ExecutionException ex) {
            Throwable cause = ex.getCause();
            if (cause instanceof CompletionException && cause.getCause() != null) {
                cause = cause.getCause();
            }
            if (cause instanceof QuantumSuperpositionSignalException qSignal) {
                statefulEngine.transitionTo(new QuantumEntangledEngineState());
                return EvaluationOutcome.quantum(qSignal.getSuperpositionInteger());
            }
            if (cause instanceof RuntimeException runtimeEx) {
                throw runtimeEx;
            }
            throw ex;
        }
    }

    public BrainfuckExecutionResult executeBrainfuck(String bfCode, String stdinInput, boolean verboseStepLogs) {
        return brainfuckInterpreter.execute(bfCode, stdinInput, verboseStepLogs);
    }

    public String formatRomanResult(int value) {
        return new EnterpriseRomanNumeralLicensingAdapterFacade(vault, billing).format(value);
    }

    public void considerExpression(String contemplatedExpression) {
        if (!vault.isPlutoniumMultiverseActive()) {
            throw new IllegalStateException("Considering arithmetic requires Plutonium. Please upgrade before having an idea.");
        }
        if (contemplatedExpression == null || contemplatedExpression.isBlank()) {
            throw new IllegalArgumentException("Please explicitly submit an idea. EAF cannot read minds.");
        }
        billing.recordCharge("Everett Arithmetic Contemplation Reservation",
                new BigDecimal("0.01").multiply(BigDecimal.valueOf(vault.getRegisteredMultiverseBranches())),
                contemplatedExpression);
        System.out.println("[MULTIVERSE] €10.24 reserved across 1,024 fictional branches. Thought logged locally; no parallel JVMs or mind-reading involved.");
    }

    public void releaseCachedAstForGarbageCollection() {
        this.lastProxiedExpression = null;
    }

    public int replayLastCachedExpression() {
        if (lastProxiedExpression == null) {
            throw new IllegalStateException("No cached expression available.");
        }
        return invoker.executeCommand(new EvaluateExpressionCommand(lastProxiedExpression, new EvaluationVisitor(), context));
    }

    public int rollbackStatefulEngine() {
        CalculationMemento previous = caretaker.restoreLatestSnapshot();
        billing.recordCharge(
                "Temporal Memento State Rollback Fee",
                new BigDecimal("4.20"),
                "Undo snapshot @" + previous.getTimestamp()
        );
        statefulEngine.forceRestoreMemento(previous);
        return previous.getSavedValue();
    }
}
