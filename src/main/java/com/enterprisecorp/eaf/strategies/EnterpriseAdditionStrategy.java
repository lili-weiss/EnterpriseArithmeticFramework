package com.enterprisecorp.eaf.strategies;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.security.MtlsGrpcClientStub;

public class EnterpriseAdditionStrategy implements BinaryOperationStrategy {
    private final CalculationExecutionContext context;
    private final MtlsGrpcClientStub grpcClient;

    public EnterpriseAdditionStrategy(CalculationExecutionContext context, MtlsGrpcClientStub grpcClient) {
        this.context = context;
        this.grpcClient = grpcClient;
    }

    @Override
    public String symbol() { return "+"; }

    @Override
    public int execute(int a, int b) {
        context.notifyObservers("[ALU-ADD] Dispatching addition (" + a + " + " + b + ")...");
        return grpcClient.executeRemoteOperation("+", a, b, Math::addExact);
    }
}
