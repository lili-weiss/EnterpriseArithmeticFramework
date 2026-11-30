package com.enterprisecorp.eaf.state;

public class CalculationInvoker {
    public int executeCommand(CalculationCommand command) {
        return command.execute();
    }
}
