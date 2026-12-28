package com.pricetracker.comparison;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/comparisons")
public class ComparisonController {

    private final ComparisonService comparisonService;

    public ComparisonController(ComparisonService comparisonService) {
        this.comparisonService = comparisonService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CreateComparisonResponse create(
            @Valid @RequestBody CreateComparisonRequest request
    ) {
        return comparisonService.create(request);
    }
}
