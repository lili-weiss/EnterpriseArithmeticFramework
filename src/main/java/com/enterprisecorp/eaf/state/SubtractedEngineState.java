package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class SubtractedEngineState implements EngineLifecycleState {
    @Override
    public void commitResult(StatefulCalculationEngine engine, int value) {
        throw new IllegalStateException("Engine locked after subtraction. Use resetForNewTransaction() or instantiate a new pod.");
    }

    @Override
    public int applySubtraction(StatefulCalculationEngine engine, CalculationMemento baseMemento, int subtrahend, BinaryOperationStrategy strategy) {
        if (!engine.getVault().isPlatinumActive()) {
            throw new IllegalStateException("Chained subtractions require Enterprise Platinum License (€4,990/vCPU/mo).");
        }
        int result = strategy.execute(baseMemento.getSavedValue(), subtrahend);
        engine.setCurrentValue(result);
        engine.transitionTo(result < 0 ? new DiamondSubZeroEngineState() : new ChainedSubtractedEngineState());
        return result;
    }
}
