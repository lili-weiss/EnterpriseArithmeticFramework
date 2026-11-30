package com.enterprisecorp.eaf.state;

import com.enterprisecorp.eaf.ast.MathNode;
import com.enterprisecorp.eaf.ast.MathVisitor;
import com.enterprisecorp.eaf.audit.CalculationExecutionContext;

public class EvaluateExpressionCommand implements CalculationCommand {
    private final MathNode rootNode;
    private final MathVisitor visitor;
    private final CalculationExecutionContext context;

    public EvaluateExpressionCommand(MathNode rootNode, MathVisitor visitor, CalculationExecutionContext context) {
        this.rootNode = rootNode;
        this.visitor = visitor;
        this.context = context;
    }

    @Override
    public int execute() {
        context.notifyObservers("[COMMAND] Starting Transactional AST Evaluation...");
        int result = rootNode.accept(visitor);
        context.notifyObservers("[COMMAND] Transactional AST Evaluation finished (result=" + result + ").");
        return result;
    }
}
