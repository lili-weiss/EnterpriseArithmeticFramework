package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class OperationComposite implements MathNode {
    private final MathNode left;
    private final MathNode right;
    private final BinaryOperationStrategy strategy;

    public OperationComposite(MathNode left, MathNode right, BinaryOperationStrategy strategy) {
        this.left = left;
        this.right = right;
        this.strategy = strategy;
    }

    public MathNode getLeft() { return left; }
    public MathNode getRight() { return right; }
    public BinaryOperationStrategy getStrategy() { return strategy; }

    @Override
    public int accept(MathVisitor visitor) {
        return visitor.visit(this);
    }
}
