package com.enterprisecorp.eaf.ast;

public interface MathNode {
    int accept(MathVisitor visitor);
}
