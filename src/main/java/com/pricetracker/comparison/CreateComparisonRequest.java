package com.pricetracker.comparison;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record CreateComparisonRequest(
        @NotBlank(message = "Informe o nome do produto.")
        @Size(max = 120, message = "O nome do produto deve ter no máximo 120 caracteres.")
        String productName,

        @NotBlank(message = "Informe a categoria.")
        @Size(max = 60, message = "A categoria deve ter no máximo 60 caracteres.")
        String category,

        @NotNull(message = "Selecione o tipo de pesquisa.")
        ComparisonMode mode,

        @NotNull(message = "Informe o preço que você já conhece.")
        @DecimalMin(value = "0.01", message = "O preço deve ser maior que zero.")
        BigDecimal knownPrice,

        @Size(max = 30, message = "A condição deve ter no máximo 30 caracteres.")
        String conditionType,

        @Size(max = 2048, message = "O link deve ter no máximo 2048 caracteres.")
        String listingUrl
) {
}
