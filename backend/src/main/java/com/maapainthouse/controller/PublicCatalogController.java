package com.maapainthouse.controller;

import com.maapainthouse.dto.CatalogDtos.*;
import com.maapainthouse.entity.PaintColour;
import com.maapainthouse.entity.ShopSettings;
import com.maapainthouse.service.CatalogService;
import com.maapainthouse.service.EnquiryService;
import com.maapainthouse.service.RateLimiterService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/public")
public class PublicCatalogController {

    private final CatalogService catalogService;
    private final EnquiryService enquiryService;
    private final RateLimiterService rateLimiterService;

    public PublicCatalogController(
            CatalogService catalogService,
            EnquiryService enquiryService,
            RateLimiterService rateLimiterService
    ) {
        this.catalogService = catalogService;
        this.enquiryService = enquiryService;
        this.rateLimiterService = rateLimiterService;
    }

    @GetMapping("/products")
    public Page<ProductResponse> listProducts(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String brandSlug,
            @RequestParam(required = false) String categorySlug,
            @RequestParam(required = false) String usageArea,
            @RequestParam(required = false) String finish,
            @RequestParam(required = false) String availabilityStatus,
            @RequestParam(required = false) Boolean featured,
            @RequestParam(required = false, defaultValue = "featured") String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return catalogService.searchProducts(
                search, brandSlug, categorySlug, usageArea, finish,
                availabilityStatus, featured, sort, page, size);
    }

    @GetMapping("/products/{slug}")
    public ProductResponse getProduct(@PathVariable String slug) {
        return catalogService.getProductBySlug(slug);
    }

    @GetMapping("/brands")
    public List<BrandDto> listBrands() {
        return catalogService.getPublicBrands();
    }

    @GetMapping("/categories")
    public List<CategoryDto> listCategories() {
        return catalogService.getPublicCategories();
    }

    @GetMapping("/colours")
    public List<PaintColour> listColours() {
        return catalogService.getPaintColours();
    }

    @GetMapping("/offers")
    public List<OfferDto> listOffers() {
        return catalogService.getPublicOffers();
    }

    @GetMapping("/settings")
    public ShopSettings getSettings() {
        return catalogService.getSettings();
    }

    @PostMapping("/enquiries")
    @ResponseStatus(HttpStatus.CREATED)
    public EnquiryResponse submitEnquiry(
            @Valid @RequestBody EnquiryRequest request,
            HttpServletRequest httpRequest
    ) {
        String ip = httpRequest.getRemoteAddr();
        rateLimiterService.checkAllowed(ip != null ? ip : "unknown");
        return enquiryService.submit(request);
    }
}
