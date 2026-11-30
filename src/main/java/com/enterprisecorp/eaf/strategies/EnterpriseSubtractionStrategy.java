package com.enterprisecorp.eaf.strategies;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.security.MtlsGrpcClientStub;

public class EnterpriseSubtractionStrategy implements BinaryOperationStrategy {
    private final CalculationExecutionContext context;
    private final MtlsGrpcClientStub grpcClient;

    public EnterpriseSubtractionStrategy(CalculationExecutionContext context, MtlsGrpcClientStub grpcClient) {
        this.context = context;
        this.grpcClient = grpcClient;
    }

    @Override
    public String symbol() { return "-"; }

    @Override
    public int execute(int a, int b) {
        context.notifyObservers("[ALU-SUB] Dispatching subtraction (" + a + " - " + b + ")...");
        return grpcClient.executeRemoteOperation("-", a, b, Math::subtractExact);
    }
}
