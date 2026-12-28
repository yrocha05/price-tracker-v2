package com.pricetracker.comparison;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record OfferResponse(
        String merchant,
        BigDecimal price,
        String productUrl,
        BigDecimal shippingPrice,
        String condition,
        LocalDateTime collectedAt
) {
}
