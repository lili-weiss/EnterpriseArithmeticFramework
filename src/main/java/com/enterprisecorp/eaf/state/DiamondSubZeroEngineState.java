package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class DiamondSubZeroEngineState implements EngineLifecycleState {
    @Override
    public void commitResult(StatefulCalculationEngine engine, int value) {
        engine.setCurrentValue(value);
    }

    @Override
    public int applySubtraction(StatefulCalculationEngine engine, CalculationMemento baseMemento, int subtrahend, BinaryOperationStrategy strategy) {
        int result = strategy.execute(baseMemento.getSavedValue(), subtrahend);
        engine.setCurrentValue(result);
        return result;
    }
}
