package com.enterprisecorp.eaf.ast;

public class EvaluationVisitor implements MathVisitor {
    @Override
    public int visit(OperandLeaf leaf) {
        return leaf.getValue();
    }

    @Override
    public int visit(UnaryNegationNode negationNode) {
        return negationNode.evaluateUnary(this);
    }

    @Override
    public int visit(OperationComposite composite) {
        int leftVal = composite.getLeft().accept(this);
        int rightVal = composite.getRight().accept(this);
        return composite.getStrategy().execute(leftVal, rightVal);
    }
}
