package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;

public class StatefulSubtractionCommand implements CalculationCommand {
    private final StatefulCalculationEngine engine;
    private final CalculationHistoryCaretaker caretaker;
    private final int subtrahend;
    private final BinaryOperationStrategy strategy;

    public StatefulSubtractionCommand(
            StatefulCalculationEngine engine,
            CalculationHistoryCaretaker caretaker,
            int subtrahend,
            BinaryOperationStrategy strategy
    ) {
        this.engine = engine;
        this.caretaker = caretaker;
        this.subtrahend = subtrahend;
        this.strategy = strategy;
    }

    @Override
    public int execute() {
        CalculationMemento snapshot = caretaker.restoreLatestSnapshot();
        int res = engine.executeStatefulSubtraction(snapshot, subtrahend, strategy);
        caretaker.saveSnapshot(engine.createMemento());
        return res;
    }
}
