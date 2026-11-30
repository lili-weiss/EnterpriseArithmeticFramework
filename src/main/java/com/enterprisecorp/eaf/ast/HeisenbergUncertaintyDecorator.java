package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;

public class HeisenbergUncertaintyDecorator implements MathNode {
    private final MathNode wrapped;
    private final CalculationExecutionContext context;
    private final FinOpsBillingLedger billing;

    public HeisenbergUncertaintyDecorator(MathNode wrapped, CalculationExecutionContext context, FinOpsBillingLedger billing) {
        this.wrapped = wrapped;
        this.context = context;
        this.billing = billing;
    }

    @Override
    public int accept(MathVisitor visitor) {
        long startNano = System.nanoTime();
        int result = wrapped.accept(visitor);
        long elapsedNano = System.nanoTime() - startNano;
        if (billing.isHeisenbergComplianceSurchargeActive()) {
            context.notifyObservers("[HEISENBERG-MONITOR] Exact value (" + result + ") + exact duration ("
                    + elapsedNano + " ns) logged -> 2x vCPU Compliance Surcharge active.");
        }
        return result;
    }
}
