package com.maapainthouse.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public final class CatalogDtos {
    private CatalogDtos() {}

    public record LoginRequest(@NotBlank String username, @NotBlank String password) {}
    public record LoginResponse(String token, String username, String role) {}

    public record VariantDto(
            Long id,
            @NotBlank String sizeLabel,
            @NotBlank String unit,
            BigDecimal price,
            int stockQuantity,
            String availabilityStatus
    ) {}

    public record ProductImageDto(
            Long id,
            String imageUrl,
            String altText,
            boolean primaryImage,
            int displayOrder
    ) {}

    public record ProductResponse(
            Long id,
            String name,
            String slug,
            Long brandId,
            String brandName,
            String brandSlug,
            Long categoryId,
            String categoryName,
            String categorySlug,
            String paintType,
            String usageArea,
            String finish,
            String shortDescription,
            String detailedDescription,
            String surfaceSuitability,
            String coverage,
            String applicationInstructions,
            String officialReferenceUrl,
            boolean featured,
            boolean active,
            String availabilityStatus,
            List<VariantDto> variants,
            List<ProductImageDto> images
    ) {}

    public record ProductRequest(
            @NotBlank @Size(max = 200) String name,
            @NotBlank @Size(max = 220) String slug,
            Long brandId,
            Long categoryId,
            String paintType,
            String usageArea,
            String finish,
            String shortDescription,
            String detailedDescription,
            String surfaceSuitability,
            String coverage,
            String applicationInstructions,
            String officialReferenceUrl,
            boolean featured,
            boolean active,
            String availabilityStatus,
            List<VariantDto> variants
    ) {}

    public record BrandDto(
            Long id,
            @NotBlank String name,
            @NotBlank String slug,
            String tagline,
            String description,
            String officialUrl,
            String logoUrl,
            boolean featured,
            boolean authorizedDealer,
            boolean active
    ) {}

    public record CategoryDto(
            Long id,
            @NotBlank String name,
            @NotBlank String nameHi,
            @NotBlank String slug,
            String description,
            String imageUrl,
            int displayOrder,
            boolean active
    ) {}

    public record OfferDto(
            Long id,
            @NotBlank String title,
            String subtitle,
            @NotBlank String discountText,
            String bannerImageUrl,
            LocalDate startDate,
            LocalDate expiryDate,
            boolean active
    ) {}

    public record EnquiryRequest(
            @NotBlank @Size(max = 140) String customerName,
            @NotBlank @Size(max = 30) String phone,
            String email,
            Long productId,
            String productName,
            String paintColourName,
            @NotBlank @Size(max = 2000) String message,
            String preferredContactMethod
    ) {}

    public record EnquiryResponse(
            Long id,
            String customerName,
            String phone,
            String email,
            Long productId,
            String productName,
            String paintColourName,
            String message,
            String preferredContactMethod,
            String status,
            Instant createdAt
    ) {}

    public record EnquiryStatusRequest(@NotBlank String status) {}

    public record DashboardMetricsResponse(
            long totalProducts,
            long totalCategories,
            long totalBrands,
            long availableProducts,
            long enquireAvailabilityProducts,
            long outOfStockProducts,
            long totalEnquiries,
            long newEnquiries,
            List<EnquiryResponse> recentEnquiries
    ) {}
}
