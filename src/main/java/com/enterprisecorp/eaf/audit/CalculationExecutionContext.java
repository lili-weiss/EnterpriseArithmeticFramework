package com.enterprisecorp.eaf.audit;

import java.util.ArrayList;
import java.util.List;

public class CalculationExecutionContext {
    private static volatile CalculationExecutionContext sharedInstance;
    private final List<CalculationObserver> observers = new ArrayList<>();
    private boolean suppressPerStepEvents = false;

    public CalculationExecutionContext() {}

    public static CalculationExecutionContext getInstance() {
        if (sharedInstance == null) {
            synchronized (CalculationExecutionContext.class) {
                if (sharedInstance == null) {
                    sharedInstance = new CalculationExecutionContext();
                }
            }
        }
        return sharedInstance;
    }

    public void setSuppressPerStepEvents(boolean suppressPerStepEvents) {
        this.suppressPerStepEvents = suppressPerStepEvents;
    }

    public boolean isSuppressPerStepEvents() {
        return suppressPerStepEvents;
    }

    public void registerObserver(CalculationObserver observer) {
        observers.add(observer);
    }

    public void notifyObservers(String message) {
        if (suppressPerStepEvents) {
            return;
        }
        notifyCriticalObservers(message);
    }

    public void notifyCriticalObservers(String message) {
        for (CalculationObserver observer : observers) {
            observer.onEvent(message);
        }
    }
}
