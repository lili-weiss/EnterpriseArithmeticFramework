package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class StatefulCalculationEngine {
    private EngineLifecycleState currentState = new IdleEngineState();
    private int currentValue;
    private final CalculationExecutionContext context;
    private final EnterpriseLicenseVault vault;

    public StatefulCalculationEngine(CalculationExecutionContext context, EnterpriseLicenseVault vault) {
        this.context = context;
        this.vault = vault;
    }

    public EnterpriseLicenseVault getVault() {
        return vault;
    }

    public void resetForNewTransaction() {
        this.currentState = new IdleEngineState();
    }

    public void transitionTo(EngineLifecycleState nextState) {
        context.notifyObservers("[STATE-MACHINE] " + currentState.getClass().getSimpleName()
                + " -> " + nextState.getClass().getSimpleName());
        this.currentState = nextState;
    }

    public void commitResult(int value) {
        currentState.commitResult(this, value);
    }

    public void recordArbitraryEvaluation(int value) {
        this.currentValue = value;
        transitionTo(value < 0 ? new DiamondSubZeroEngineState() : new EvaluatedEngineState());
    }

    public void forceRestoreMemento(CalculationMemento memento) {
        this.currentValue = memento.getSavedValue();
        transitionTo(currentValue < 0 ? new DiamondSubZeroEngineState() : new EvaluatedEngineState());
    }

    public int executeStatefulSubtraction(CalculationMemento memento, int subtrahend, BinaryOperationStrategy strategy) {
        return currentState.applySubtraction(this, memento, subtrahend, strategy);
    }

    public CalculationMemento createMemento() {
        return new CalculationMemento(this.currentValue);
    }

    public void setCurrentValue(int currentValue) {
        this.currentValue = currentValue;
    }
}
