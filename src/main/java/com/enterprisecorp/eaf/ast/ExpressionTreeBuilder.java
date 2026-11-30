package com.enterprisecorp.eaf.ast;

public interface ExpressionTreeBuilder {
    ExpressionTreeBuilder withInitialOperand(int value);
    ExpressionTreeBuilder addOperand(int value);
    ExpressionTreeBuilder subtractOperand(int value);
    ExpressionTreeBuilder multiplyByOperand(int value);
    ExpressionTreeBuilder divideByOperand(int value);
    MathNode build();
}
