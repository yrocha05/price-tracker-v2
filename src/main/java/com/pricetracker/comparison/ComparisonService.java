package com.pricetracker.comparison;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.List;

@Service
public class ComparisonService {

    private final ProductSearchRepository repository;

    public ComparisonService(ProductSearchRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public CreateComparisonResponse create(CreateComparisonRequest request) {
        String condition = request.mode() == ComparisonMode.FIND_NEW
                ? normalizeCondition(request.conditionType())
                : null;

        ProductSearch search = new ProductSearch(
                request.productName().trim(),
                request.category().trim(),
                request.mode(),
                request.knownPrice(),
                condition,
                blankToNull(request.listingUrl())
        );

        ProductSearch saved = repository.save(search);

        String searchUrl = buildGoogleSearchUrl(saved);
        String message = saved.getMode() == ComparisonMode.FIND_NEW
                ? "Pesquisa registrada. O Google Shopping será aberto para consultar preços de produtos novos."
                : "Pesquisa registrada. O Google será aberto para localizar anúncios usados.";

        return new CreateComparisonResponse(
                saved.getId(),
                saved.getProductName(),
                saved.getCategory(),
                saved.getMode(),
                saved.getKnownPrice(),
                "SOURCE_NOT_CONFIGURED",
                message,
                searchUrl,
                List.of(),
                null,
                null,
                saved.getCreatedAt()
        );
    }

    private String buildGoogleSearchUrl(ProductSearch search) {
        String condition = search.getMode() == ComparisonMode.FIND_NEW
                ? "novo"
                : "usado";

        String query = search.getProductName() + " " + condition + " " + search.getCategory();
        String encodedQuery = URLEncoder.encode(query, StandardCharsets.UTF_8);

        if (search.getMode() == ComparisonMode.FIND_NEW) {
            return "https://www.google.com/search?tbm=shop&hl=pt-BR&gl=br&q=" + encodedQuery;
        }

        return "https://www.google.com/search?hl=pt-BR&gl=br&q=" + encodedQuery;
    }

    private String normalizeCondition(String condition) {
        if (condition == null || condition.isBlank()) {
            return "used";
        }
        return condition.trim().toLowerCase();
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
