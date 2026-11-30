package com.enterprisecorp.eaf.ast;

public interface MathVisitor {
    int visit(OperandLeaf leaf);
    int visit(UnaryNegationNode negationNode);
    int visit(OperationComposite composite);
}
