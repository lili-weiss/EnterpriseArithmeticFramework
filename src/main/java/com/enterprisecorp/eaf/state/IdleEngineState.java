package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class IdleEngineState implements EngineLifecycleState {
    @Override
    public void commitResult(StatefulCalculationEngine engine, int value) {
        engine.setCurrentValue(value);
        engine.transitionTo(value < 0 ? new DiamondSubZeroEngineState() : new EvaluatedEngineState());
    }

    @Override
    public int applySubtraction(StatefulCalculationEngine engine, CalculationMemento baseMemento, int subtrahend, BinaryOperationStrategy strategy) {
        throw new IllegalStateException("Cannot subtract while StatefulCalculationEngine is in IDLE state.");
    }
}
