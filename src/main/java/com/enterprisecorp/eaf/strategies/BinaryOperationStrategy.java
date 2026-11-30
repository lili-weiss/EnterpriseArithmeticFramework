package com.enterprisecorp.eaf.strategies;

public interface BinaryOperationStrategy {
    String symbol();
    int execute(int a, int b);
}
