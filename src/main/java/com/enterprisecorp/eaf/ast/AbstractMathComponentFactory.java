package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public interface AbstractMathComponentFactory {
    MathNode createOperand(int value);
    MathNode createUnaryNegation(MathNode inner, boolean isDoubleNegation);
    BinaryOperationStrategy createAdditionStrategy();
    BinaryOperationStrategy createSubtractionStrategy();
    BinaryOperationStrategy createMultiplicationStrategy();
    BinaryOperationStrategy createDivisionStrategy();
    MathNode createOperationNode(MathNode left, MathNode right, BinaryOperationStrategy strategy);
    MathNode wrapInCachingProxy(MathNode node, String expressionKey);
}
