package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.audit.CalculationExecutionContext;
import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.security.ZeroKnowledgeNegativeProof;
import com.enterprisecorp.eaf.security.ZeroKnowledgeProver;
import java.math.BigDecimal;

public class UnaryNegationNode implements MathNode {
    private final MathNode innerNode;
    private final boolean isDoubleNegation;
    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;
    private final CalculationExecutionContext context;

    public UnaryNegationNode(
            MathNode innerNode,
            boolean isDoubleNegation,
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing,
            CalculationExecutionContext context
    ) {
        this.innerNode = innerNode;
        this.isDoubleNegation = isDoubleNegation;
        this.vault = vault;
        this.billing = billing;
        this.context = context;
    }

    public int evaluateUnary(MathVisitor visitor) {
        if (!vault.isDiamondActive()) {
            throw new ArithmeticException("Unary negation ('-') requires Enterprise Diamond Add-On (€19,490/vCPU/mo).");
        }
        int innerVal = innerNode.accept(visitor);
        int negated = Math.negateExact(innerVal);

        ZeroKnowledgeNegativeProof proof = ZeroKnowledgeProver.generateWitness("UNARY_NEGATION", negated);
        if (!ZeroKnowledgeProver.verifyProof(proof)) {
            throw new SecurityException("ZKP witness failed for unary negation!");
        }
        billing.recordCharge(
                "Zero-Knowledge Proof Negative Sign Fee",
                new BigDecimal("0.85"),
                "Generated unary '-' sign"
        );

        if (isDoubleNegation) {
            billing.recordCharge(
                    "Sign-Flip Clearing Flat-Rate (-(-x))",
                    new BigDecimal("0.30"),
                    "Double negation clearing surcharge"
            );
            context.notifyObservers("[ZKP-SIGN-CLEARING] Double negation detected! Applied €0.30 Sign-Flip Clearing Flat-Rate.");
        }
        return negated;
    }

    @Override
    public int accept(MathVisitor visitor) {
        return visitor.visit(this);
    }
}
