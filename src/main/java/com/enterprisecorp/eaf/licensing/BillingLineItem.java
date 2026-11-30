package com.enterprisecorp.eaf.licensing;

import java.math.BigDecimal;

public final class BillingLineItem {
    private final String category;
    private final BigDecimal amountEur;
    private final String detail;

    public BillingLineItem(String category, BigDecimal amountEur, String detail) {
        this.category = category;
        this.amountEur = amountEur;
        this.detail = detail;
    }

    public String getCategory() { return category; }
    public BigDecimal getAmountEur() { return amountEur; }
    public String getDetail() { return detail; }
}
