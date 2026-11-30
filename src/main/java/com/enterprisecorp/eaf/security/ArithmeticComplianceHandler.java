package com.enterprisecorp.eaf.security;

public abstract class ArithmeticComplianceHandler {
    protected ArithmeticComplianceHandler next;

    public ArithmeticComplianceHandler linkWith(ArithmeticComplianceHandler next) {
        this.next = next;
        return next;
    }

    public void validate(String opSymbol, int left, int right) {
        check(opSymbol, left, right);
        if (next != null) {
            next.validate(opSymbol, left, right);
        }
    }

    protected abstract void check(String opSymbol, int left, int right);
}
