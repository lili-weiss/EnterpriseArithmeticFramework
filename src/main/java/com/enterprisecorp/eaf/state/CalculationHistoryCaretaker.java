package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import java.util.ArrayDeque;
import java.util.Deque;

public class CalculationHistoryCaretaker {
    private final Deque<CalculationMemento> historyStack = new ArrayDeque<>();
    private final CalculationExecutionContext context;

    public CalculationHistoryCaretaker(CalculationExecutionContext context) {
        this.context = context;
    }

    public void saveSnapshot(CalculationMemento memento) {
        context.notifyObservers("[MEMENTO] Snapshot persisted (value=" + memento.getSavedValue()
                + ", nanoTime=" + memento.getTimestamp() + ")");
        historyStack.push(memento);
    }

    public CalculationMemento restoreLatestSnapshot() {
        if (historyStack.isEmpty()) {
            throw new IllegalStateException("No Memento snapshot available in Caretaker history stack!");
        }
        return historyStack.pop();
    }
}
