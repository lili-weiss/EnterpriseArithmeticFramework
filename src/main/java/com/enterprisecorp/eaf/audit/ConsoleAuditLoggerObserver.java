package com.enterprisecorp.eaf.audit;

public class ConsoleAuditLoggerObserver implements CalculationObserver {
    private boolean enabled;

    public ConsoleAuditLoggerObserver(boolean enabled) {
        this.enabled = enabled;
    }

    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }

    @Override
    public void onEvent(String eventMessage) {
        if (enabled) {
            System.out.println("[AUDIT-LOG] " + System.currentTimeMillis() + " :: " + eventMessage);
        }
    }
}
