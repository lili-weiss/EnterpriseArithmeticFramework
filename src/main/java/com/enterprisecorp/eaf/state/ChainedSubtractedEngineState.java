package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class ChainedSubtractedEngineState implements EngineLifecycleState {
    @Override
    public void commitResult(StatefulCalculationEngine engine, int value) {
        throw new IllegalStateException("Engine finalized in Platinum Chained State.");
    }

    @Override
    public int applySubtraction(StatefulCalculationEngine engine, CalculationMemento baseMemento, int subtrahend, BinaryOperationStrategy strategy) {
        if (!engine.getVault().isPlatinumActive()) {
            throw new IllegalStateException("Chained subtractions require Enterprise Platinum License.");
        }
        int result = strategy.execute(baseMemento.getSavedValue(), subtrahend);
        engine.setCurrentValue(result);
        if (result < 0) {
            engine.transitionTo(new DiamondSubZeroEngineState());
        }
        return result;
    }
}
