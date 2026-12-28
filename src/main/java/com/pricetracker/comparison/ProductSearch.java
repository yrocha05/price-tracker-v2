package com.pricetracker.comparison;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "product_searches")
public class ProductSearch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String productName;

    @Column(nullable = false, length = 60)
    private String category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ComparisonMode mode;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal knownPrice;

    @Column(length = 30)
    private String conditionType;

    @Column(length = 2048)
    private String listingUrl;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    protected ProductSearch() {
    }

    public ProductSearch(
            String productName,
            String category,
            ComparisonMode mode,
            BigDecimal knownPrice,
            String conditionType,
            String listingUrl
    ) {
        this.productName = productName;
        this.category = category;
        this.mode = mode;
        this.knownPrice = knownPrice;
        this.conditionType = conditionType;
        this.listingUrl = listingUrl;
    }

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public String getProductName() {
        return productName;
    }

    public String getCategory() {
        return category;
    }

    public ComparisonMode getMode() {
        return mode;
    }

    public BigDecimal getKnownPrice() {
        return knownPrice;
    }

    public String getConditionType() {
        return conditionType;
    }

    public String getListingUrl() {
        return listingUrl;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
