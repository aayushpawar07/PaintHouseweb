package com.maapainthouse.mapper;

import com.maapainthouse.dto.CatalogDtos.*;
import com.maapainthouse.entity.*;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class CatalogMapper {

    public ProductResponse toProductResponse(Product p) {
        List<VariantDto> variants = p.getVariants().stream()
                .map(v -> new VariantDto(
                        v.getId(),
                        v.getSizeLabel(),
                        v.getUnit(),
                        v.getPrice(),
                        v.getStockQuantity(),
                        v.getAvailabilityStatus()
                ))
                .toList();

        List<ProductImageDto> images = p.getImages().stream()
                .map(i -> new ProductImageDto(
                        i.getId(),
                        i.getImageUrl(),
                        i.getAltText(),
                        i.isPrimaryImage(),
                        i.getDisplayOrder()
                ))
                .toList();

        return new ProductResponse(
                p.getId(),
                p.getName(),
                p.getSlug(),
                p.getBrand().getId(),
                p.getBrand().getName(),
                p.getBrand().getSlug(),
                p.getCategory().getId(),
                p.getCategory().getName(),
                p.getCategory().getSlug(),
                p.getPaintType(),
                p.getUsageArea(),
                p.getFinish(),
                p.getShortDescription(),
                p.getDetailedDescription(),
                p.getSurfaceSuitability(),
                p.getCoverage(),
                p.getApplicationInstructions(),
                p.getOfficialReferenceUrl(),
                p.isFeatured(),
                p.isActive(),
                p.getAvailabilityStatus(),
                variants,
                images
        );
    }

    public BrandDto toBrandDto(Brand b) {
        return new BrandDto(
                b.getId(), b.getName(), b.getSlug(), b.getTagline(),
                b.getDescription(), b.getOfficialUrl(), b.getLogoUrl(),
                b.isFeatured(), b.isAuthorizedDealer(), b.isActive()
        );
    }

    public CategoryDto toCategoryDto(Category c) {
        return new CategoryDto(
                c.getId(), c.getName(), c.getNameHi(), c.getSlug(),
                c.getDescription(), c.getImageUrl(), c.getDisplayOrder(), c.isActive()
        );
    }

    public OfferDto toOfferDto(Offer o) {
        return new OfferDto(
                o.getId(), o.getTitle(), o.getSubtitle(), o.getDiscountText(),
                o.getBannerImageUrl(), o.getStartDate(), o.getExpiryDate(), o.isActive()
        );
    }

    public EnquiryResponse toEnquiryResponse(Enquiry e) {
        return new EnquiryResponse(
                e.getId(), e.getCustomerName(), e.getPhone(), e.getEmail(),
                e.getProductId(), e.getProductName(), e.getPaintColourName(),
                e.getMessage(), e.getPreferredContactMethod(), e.getStatus(),
                e.getCreatedAt()
        );
    }
}
