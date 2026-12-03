package com.enterprisecorp.eaf.ast;

import com.enterprisecorp.eaf.licensing.EnterpriseLicenseVault;
import com.enterprisecorp.eaf.licensing.FinOpsBillingLedger;
import com.enterprisecorp.eaf.roman.EnterpriseRomanNumeralLicensingAdapterFacade;
import com.enterprisecorp.eaf.strategies.BinaryOperationStrategy;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Recursive-Descent PEMDAS/BODMAS Compiler that turns string expressions like
 * "((10 + 5) * 4 - 18) / 7 + -3" into fully decorated Enterprise Composite ASTs.
 */
public class EnterpriseExpressionCompiler {
    private final AbstractMathComponentFactory factory;
    private final EnterpriseLicenseVault vault;
    private final FinOpsBillingLedger billing;

    private List<String> tokens;
    private int pos;
    private int operandCount;
    private int parenthesizedGroupCount;

    public EnterpriseExpressionCompiler(
            AbstractMathComponentFactory factory,
            EnterpriseLicenseVault vault,
            FinOpsBillingLedger billing
    ) {
        this.factory = factory;
        this.vault = vault;
        this.billing = billing;
    }

    public MathNode compile(String expression) {
        if (expression == null) {
            throw new IllegalArgumentException("An arithmetic expression is required.");
        }
        this.tokens = tokenize(expression);
        if (tokens.isEmpty()) {
            throw new IllegalArgumentException("Empty arithmetic expression.");
        }
        this.pos = 0;
        this.operandCount = 0;
        this.parenthesizedGroupCount = 0;

        MathNode root = parseAddSub();
        if (pos < tokens.size()) {
            throw new IllegalArgumentException("Unexpected token in Enterprise Expression: '" + tokens.get(pos) + "'");
        }
        return root;
    }

    private MathNode parseAddSub() {
        MathNode left = parseMulDiv();
        int chainedSubtractionsInGroup = 0;
        while (pos < tokens.size() && (peek().equals("+") || peek().equals("-"))) {
            String op = consume();
            MathNode right = parseMulDiv();
            if (op.equals("+")) {
                left = factory.createOperationNode(left, right, factory.createAdditionStrategy());
            } else {
                chainedSubtractionsInGroup++;
                if (chainedSubtractionsInGroup > 1 && !vault.isPlatinumActive()) {
                    throw new IllegalStateException("Chained subtractions require Enterprise Platinum License.");
                }
                left = factory.createOperationNode(left, right, factory.createSubtractionStrategy());
            }
        }
        return left;
    }

    private MathNode parseMulDiv() {
        MathNode left = parseUnary();
        while (pos < tokens.size() && (peek().equals("*") || peek().equals("/"))) {
            String op = consume();
            MathNode right = parseUnary();
            BinaryOperationStrategy strategy = op.equals("*")
                    ? factory.createMultiplicationStrategy()
                    : factory.createDivisionStrategy();
            left = factory.createOperationNode(left, right, strategy);
        }
        return left;
    }

    private MathNode parseUnary() {
        if (pos < tokens.size() && peek().equals("+")) {
            consume();
            return parseUnary();
        }
        if (pos < tokens.size() && peek().equals("-")) {
            consume();
            boolean nextIsAlsoMinus = pos < tokens.size() && peek().equals("-");
            MathNode inner = parseUnary();
            boolean isDoubleNegation = nextIsAlsoMinus || (inner instanceof UnaryNegationNode);
            return factory.createUnaryNegation(inner, isDoubleNegation);
        }
        return parsePrimary();
    }

    private MathNode parsePrimary() {
        if (pos >= tokens.size()) {
            throw new IllegalArgumentException("Unexpected end of arithmetic expression.");
        }
        String token = peek();
        if (token.equals("(")) {
            consume();
            parenthesizedGroupCount++;
            billing.recordCharge(
                    "AST Parentheses Precedence Override Fee",
                    new BigDecimal("0.25"),
                    "Explicit '(' grouping #" + parenthesizedGroupCount
            );
            MathNode inside = parseAddSub();
            if (pos >= tokens.size() || !peek().equals(")")) {
                throw new IllegalArgumentException("Unclosed '(' in Enterprise Expression.");
            }
            consume();
            return inside;
        }

        consume();
        int value;
        try {
            value = Character.isLetter(token.charAt(0))
                    ? new EnterpriseRomanNumeralLicensingAdapterFacade(vault, billing).parse(token)
                    : Integer.parseInt(token);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid 32-bit integer token: '" + token + "'");
        }

        operandCount++;
        if (!vault.isPlatinumActive() && operandCount > 3) {
            throw new IllegalStateException("Community Edition Quota Exceeded: Maximum 3 operands ('1 + 1 + 1') per expression!");
        }
        return factory.createOperand(value);
    }

    private String peek() { return tokens.get(pos); }
    private String consume() { return tokens.get(pos++); }

    private static List<String> tokenize(String expr) {
        List<String> out = new ArrayList<>();
        int i = 0;
        while (i < expr.length()) {
            char c = expr.charAt(i);
            if (Character.isWhitespace(c)) {
                i++;
            } else if ("+-*/()".indexOf(c) >= 0) {
                out.add(String.valueOf(c));
                i++;
            } else if (Character.isDigit(c)) {
                int start = i;
                while (i < expr.length() && Character.isDigit(expr.charAt(i))) {
                    i++;
                }
                out.add(expr.substring(start, i));
            } else if (Character.isLetter(c)) {
                int start = i;
                while (i < expr.length() && Character.isLetter(expr.charAt(i))) {
                    i = Math.incrementExact(i);
                }
                out.add(expr.substring(start, i));
            } else {
                throw new IllegalArgumentException("Unlicensed character '" + c + "' in expression: " + expr);
            }
        }
        return out;
    }
}
