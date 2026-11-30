package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public interface EngineLifecycleState {
    void commitResult(StatefulCalculationEngine engine, int value);
    int applySubtraction(StatefulCalculationEngine engine, CalculationMemento baseMemento, int subtrahend, BinaryOperationStrategy strategy);
}
