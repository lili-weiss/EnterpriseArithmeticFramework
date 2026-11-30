package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import java.math.BigDecimal;

public class CachingCalculationProxy implements MathNode {
    private final MathNode realNode;
    private final String cacheKey;
    private final EnterpriseDistributedRedisCache redisCache;
    private final CalculationExecutionContext context;
    private final FinOpsBillingLedger billing;

    public CachingCalculationProxy(
            MathNode realNode,
            String cacheKey,
            EnterpriseDistributedRedisCache redisCache,
            CalculationExecutionContext context,
            FinOpsBillingLedger billing
    ) {
        this.realNode = realNode;
        this.cacheKey = cacheKey;
        this.redisCache = redisCache;
        this.context = context;
        this.billing = billing;
    }

    @Override
    public int accept(MathVisitor visitor) {
        Integer cached = redisCache.get(cacheKey);
        if (cached == null) {
            context.notifyObservers("[REDIS-PROXY] Cache MISS for '" + cacheKey + "'. Charging €2.10 Inefficient Resource Utilization Penalty...");
            billing.recordCharge(
                    "Cache-Miss Penalty (CachingCalculationProxy)",
                    new BigDecimal("2.10"),
                    "Cache miss on expression '" + cacheKey + "'"
            );
            int evaluated = realNode.accept(visitor);
            redisCache.put(cacheKey, evaluated);
            return evaluated;
        } else {
            context.notifyObservers("[REDIS-PROXY] Cache HIT for '" + cacheKey + "' -> " + cached + ". Charging €0.45 Memoized IP Royalty...");
            billing.recordCharge(
                    "Distributed Cache-Hit IP Reuse Royalty",
                    new BigDecimal("0.45"),
                    "Cache hit on expression '" + cacheKey + "'"
            );
            return cached;
        }
    }
}
