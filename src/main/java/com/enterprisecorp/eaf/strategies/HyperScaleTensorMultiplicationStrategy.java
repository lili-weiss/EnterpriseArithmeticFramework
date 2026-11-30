package com.enterprisecorp.eaf.strategies;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.security.MtlsGrpcClientStub;
import java.math.BigDecimal;

public class HyperScaleTensorMultiplicationStrategy implements BinaryOperationStrategy {
    private final CalculationExecutionContext context;
    private final MtlsGrpcClientStub grpcClient;
    private final FinOpsBillingLedger billing;

    public HyperScaleTensorMultiplicationStrategy(
            CalculationExecutionContext context,
            MtlsGrpcClientStub grpcClient,
            FinOpsBillingLedger billing
    ) {
        this.context = context;
        this.grpcClient = grpcClient;
        this.billing = billing;
    }

    @Override
    public String symbol() { return "*"; }

    @Override
    public int execute(int a, int b) {
        if (a < 0 && b < 0) {
            billing.recordCharge(
                    "Sign-Flip Clearing Flat-Rate (- * - -> +)",
                    new BigDecimal("0.30"),
                    "Double-negative polarity inversion (" + a + " * " + b + ")"
            );
        }
        context.notifyObservers("[TENSOR-MUL] Dispatching 1x1 matrix product [" + a + "] x [" + b + "] to Titanium Tensor Core...");
        int product = grpcClient.executeRemoteOperation("*", a, b, Math::multiplyExact);
        billing.recordCharge(
                "Titanium Tensor ALU Compute Cycle Fee",
                new BigDecimal("0.95"),
                "Tensor product " + a + " * " + b
        );
        return product;
    }
}
