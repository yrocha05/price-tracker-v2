package com.pricetracker.comparison;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record CreateComparisonResponse(
        Long searchId,
        String productName,
        String category,
        ComparisonMode mode,
        BigDecimal knownPrice,
        String status,
        String message,
        String searchUrl,
        List<OfferResponse> offers,
        BigDecimal lowestPrice,
        BigDecimal averagePrice,
        LocalDateTime createdAt
) {
}
