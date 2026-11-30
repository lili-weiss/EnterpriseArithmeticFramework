package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class QuantumEntangledEngineState implements EngineLifecycleState {
    @Override
    public void commitResult(StatefulCalculationEngine engine, int value) {
        engine.setCurrentValue(value);
        engine.transitionTo(value < 0 ? new DiamondSubZeroEngineState() : new EvaluatedEngineState());
    }

    @Override
    public int applySubtraction(StatefulCalculationEngine engine, CalculationMemento baseMemento, int subtrahend, BinaryOperationStrategy strategy) {
        int result = strategy.execute(baseMemento.getSavedValue(), subtrahend);
        engine.setCurrentValue(result);
        engine.transitionTo(result < 0 ? new DiamondSubZeroEngineState() : new SubtractedEngineState());
        return result;
    }
}
