package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.gc.EnterpriseManagedObjectDisposalCleanerObserverFacade;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.security.MtlsGrpcClientStub;
import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;
import com.enterprisecorp.eaf.strategies.EnterpriseAdditionStrategy;
import com.enterprisecorp.eaf.strategies.EnterpriseSubtractionStrategy;
import com.enterprisecorp.eaf.strategies.HyperScaleTensorMultiplicationStrategy;
import com.enterprisecorp.eaf.strategies.QuantumAwareEnterpriseDivisionStrategy;

public class UnifiedEnterpriseMathFactory implements AbstractMathComponentFactory {
    private final CalculationExecutionContext context;
    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;
    private final MtlsGrpcClientStub grpcClient;
    private final EnterpriseDistributedRedisCache redisCache;
    private final OperandSpecification operandSpec;
    private EnterpriseManagedObjectDisposalCleanerObserverFacade modaasCleanerObserver;

    public UnifiedEnterpriseMathFactory(
            CalculationExecutionContext context,
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            MtlsGrpcClientStub grpcClient,
            EnterpriseDistributedRedisCache redisCache
    ) {
        this.context = context;
        this.vault = vault;
        this.billing = billing;
        this.grpcClient = grpcClient;
        this.redisCache = redisCache;
        this.operandSpec = new DynamicTieredOperandSpecification(vault);
    }

    public void attachModaasCleanerObserver(
            EnterpriseManagedObjectDisposalCleanerObserverFacade modaasCleanerObserver) {
        this.modaasCleanerObserver = modaasCleanerObserver;
    }

    @Override
    public MathNode createOperand(int value) {
        OperandLeaf operandLeaf = new OperandLeaf(value);
        if (modaasCleanerObserver != null && modaasCleanerObserver.isAutomaticAstOperandTrackingActive()) {
            modaasCleanerObserver.registerAstOperandForDisposalRoyalties(operandLeaf, value);
        }
        return new ValidatedOperandDecorator(operandLeaf, operandSpec);
    }

    @Override
    public MathNode createUnaryNegation(MathNode inner, boolean isDoubleNegation) {
        return new UnaryNegationNode(inner, isDoubleNegation, vault, billing, context);
    }

    @Override
    public BinaryOperationStrategy createAdditionStrategy() {
        return new EnterpriseAdditionStrategy(context, grpcClient);
    }

    @Override
    public BinaryOperationStrategy createSubtractionStrategy() {
        return new EnterpriseSubtractionStrategy(context, grpcClient);
    }

    @Override
    public BinaryOperationStrategy createMultiplicationStrategy() {
        return new HyperScaleTensorMultiplicationStrategy(context, grpcClient, billing);
    }

    @Override
    public BinaryOperationStrategy createDivisionStrategy() {
        return new QuantumAwareEnterpriseDivisionStrategy(context, vault, grpcClient, billing);
    }

    @Override
    public MathNode createOperationNode(MathNode left, MathNode right, BinaryOperationStrategy strategy) {
        return new OperationComposite(left, right, strategy);
    }

    @Override
    public MathNode wrapInCachingProxy(MathNode node, String expressionKey) {
        String tierScopedKey = vault.getHighestActiveTierName() + "::" + expressionKey;
        return new CachingCalculationProxy(node, tierScopedKey, redisCache, context, billing);
    }
}
