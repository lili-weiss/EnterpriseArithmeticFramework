package com.enterprisecorp.eaf.ast;

public class ValidatedOperandDecorator implements MathNode {
    private final MathNode wrappedNode;
    private final OperandSpecification specification;

    public ValidatedOperandDecorator(MathNode wrappedNode, OperandSpecification specification) {
        this.wrappedNode = wrappedNode;
        this.specification = specification;
    }

    @Override
    public int accept(MathVisitor visitor) {
        int val = wrappedNode.accept(visitor);
        specification.verifyCompliance(val);
        return val;
    }
}
