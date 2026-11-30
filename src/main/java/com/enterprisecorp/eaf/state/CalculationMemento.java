package com.enterprisecorp.eaf.state;

public final class CalculationMemento {
    private final int savedValue;
    private final long timestamp;

    public CalculationMemento(int savedValue) {
        this.savedValue = savedValue;
        this.timestamp = System.nanoTime();
    }

    public int getSavedValue() { return savedValue; }
    public long getTimestamp() { return timestamp; }
}
