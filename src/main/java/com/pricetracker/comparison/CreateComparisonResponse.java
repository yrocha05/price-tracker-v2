package com.pricetracker.comparison;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CreateComparisonResponse(
        Long searchId,
        String productName,
        String category,
        ComparisonMode mode,
        BigDecimal knownPrice,
        String status,
        String message,
        String searchUrl,
        LocalDateTime createdAt
) {
}
