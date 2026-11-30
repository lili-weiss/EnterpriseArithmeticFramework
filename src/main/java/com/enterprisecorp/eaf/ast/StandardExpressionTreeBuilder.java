package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;

public class StandardExpressionTreeBuilder implements ExpressionTreeBuilder {
    private final AbstractMathComponentFactory factory;
    private final EnterpriseLicenseVault vault;
    private MathNode currentRoot;
    private int operandCount = 0;

    public StandardExpressionTreeBuilder(AbstractMathComponentFactory factory, EnterpriseLicenseVault vault) {
        this.factory = factory;
        this.vault = vault;
    }

    private void checkOperandCountQuota() {
        operandCount++;
        if (!vault.isPlatinumActive() && operandCount > 3) {
            throw new IllegalStateException("Community Edition Quota Exceeded: Maximum 3 operands ('1 + 1 + 1') per expression! Upgrade to Platinum (€4,990/mo) for unlimited operands.");
        }
    }

    @Override
    public ExpressionTreeBuilder withInitialOperand(int value) {
        checkOperandCountQuota();
        this.currentRoot = factory.createOperand(value);
        return this;
    }

    @Override
    public ExpressionTreeBuilder addOperand(int value) {
        ensureInitialized();
        checkOperandCountQuota();
        this.currentRoot = factory.createOperationNode(currentRoot, factory.createOperand(value), factory.createAdditionStrategy());
        return this;
    }

    @Override
    public ExpressionTreeBuilder subtractOperand(int value) {
        ensureInitialized();
        checkOperandCountQuota();
        this.currentRoot = factory.createOperationNode(currentRoot, factory.createOperand(value), factory.createSubtractionStrategy());
        return this;
    }

    @Override
    public ExpressionTreeBuilder multiplyByOperand(int value) {
        ensureInitialized();
        checkOperandCountQuota();
        this.currentRoot = factory.createOperationNode(currentRoot, factory.createOperand(value), factory.createMultiplicationStrategy());
        return this;
    }

    @Override
    public ExpressionTreeBuilder divideByOperand(int value) {
        ensureInitialized();
        checkOperandCountQuota();
        this.currentRoot = factory.createOperationNode(currentRoot, factory.createOperand(value), factory.createDivisionStrategy());
        return this;
    }

    private void ensureInitialized() {
        if (currentRoot == null) {
            throw new IllegalStateException("Initial operand must be set before applying binary operations.");
        }
    }

    @Override
    public MathNode build() {
        ensureInitialized();
        return currentRoot;
    }
}
