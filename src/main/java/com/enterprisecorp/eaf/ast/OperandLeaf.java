package com.enterprisecorp.eaf.ast;

public class OperandLeaf implements MathNode {
    private final int value;

    public OperandLeaf(int value) {
        this.value = value;
    }

    public int getValue() {
        return value;
    }

    @Override
    public int accept(MathVisitor visitor) {
        return visitor.visit(this);
    }
}
