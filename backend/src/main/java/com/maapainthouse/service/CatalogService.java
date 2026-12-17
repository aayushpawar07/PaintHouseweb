package com.maapainthouse.service;

import com.maapainthouse.dto.CatalogDtos.*;
import com.maapainthouse.entity.*;
import com.maapainthouse.exception.GlobalExceptionHandler.BadRequestException;
import com.maapainthouse.exception.GlobalExceptionHandler.ResourceNotFoundException;
import com.maapainthouse.mapper.CatalogMapper;
import com.maapainthouse.repository.*;
import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class CatalogService {

    private final ProductRepository productRepo;
    private final BrandRepository brandRepo;
    private final CategoryRepository categoryRepo;
    private final PaintColourRepository colourRepo;
    private final OfferRepository offerRepo;
    private final ShopSettingsRepository settingsRepo;
    private final EnquiryRepository enquiryRepo;
    private final CatalogMapper mapper;

    public CatalogService(
            ProductRepository productRepo,
            BrandRepository brandRepo,
            CategoryRepository categoryRepo,
            PaintColourRepository colourRepo,
            OfferRepository offerRepo,
            ShopSettingsRepository settingsRepo,
            EnquiryRepository enquiryRepo,
            CatalogMapper mapper
    ) {
        this.productRepo = productRepo;
        this.brandRepo = brandRepo;
        this.categoryRepo = categoryRepo;
        this.colourRepo = colourRepo;
        this.offerRepo = offerRepo;
        this.settingsRepo = settingsRepo;
        this.enquiryRepo = enquiryRepo;
        this.mapper = mapper;
    }

    public Page<ProductResponse> searchProducts(
            String search,
            String brandSlug,
            String categorySlug,
            String usageArea,
            String finish,
            String availabilityStatus,
            Boolean featured,
            String sort,
            int page,
            int size
    ) {
        Specification<Product> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.isTrue(root.get("active")));

            if (search != null && !search.isBlank()) {
                String pattern = "%" + search.trim().toLowerCase() + "%";
                var brandJoin = root.join("brand", JoinType.LEFT);
                var catJoin = root.join("category", JoinType.LEFT);
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("name")), pattern),
                        cb.like(cb.lower(root.get("shortDescription")), pattern),
                        cb.like(cb.lower(root.get("paintType")), pattern),
                        cb.like(cb.lower(brandJoin.get("name")), pattern),
                        cb.like(cb.lower(catJoin.get("name")), pattern)
                ));
            }
            if (brandSlug != null && !brandSlug.isBlank()) {
                predicates.add(cb.equal(root.get("brand").get("slug"), brandSlug));
            }
            if (categorySlug != null && !categorySlug.isBlank()) {
                predicates.add(cb.equal(root.get("category").get("slug"), categorySlug));
            }
            if (usageArea != null && !usageArea.isBlank()) {
                predicates.add(cb.equal(root.get("usageArea"), usageArea));
            }
            if (finish != null && !finish.isBlank()) {
                predicates.add(cb.equal(root.get("finish"), finish));
            }
            if (availabilityStatus != null && !availabilityStatus.isBlank()) {
                predicates.add(cb.equal(root.get("availabilityStatus"), availabilityStatus));
            }
            if (Boolean.TRUE.equals(featured)) {
                predicates.add(cb.isTrue(root.get("featured")));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Sort sortObj = switch (sort == null ? "" : sort) {
            case "name-asc" -> Sort.by(Sort.Direction.ASC, "name");
            case "name-desc" -> Sort.by(Sort.Direction.DESC, "name");
            default -> Sort.by(Sort.Order.desc("featured"), Sort.Order.asc("id"));
        };

        Pageable pageable = PageRequest.of(Math.max(0, page), Math.min(200, Math.max(1, size)), sortObj);
        return productRepo.findAll(spec, pageable).map(mapper::toProductResponse);
    }

    public ProductResponse getProductBySlug(String slug) {
        Product p = productRepo.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + slug));
        return mapper.toProductResponse(p);
    }

    public List<ProductResponse> getAllAdminProducts() {
        return productRepo.findAllByOrderByIdDesc().stream().map(mapper::toProductResponse).toList();
    }

    @Transactional
    public ProductResponse createProduct(ProductRequest req) {
        if (productRepo.existsBySlug(req.slug())) {
            throw new BadRequestException("Slug already exists: " + req.slug());
        }
        Product product = new Product();
        applyProductFields(product, req);
        return mapper.toProductResponse(productRepo.save(product));
    }

    @Transactional
    public ProductResponse updateProduct(Long id, ProductRequest req) {
        Product product = productRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
        applyProductFields(product, req);
        return mapper.toProductResponse(productRepo.save(product));
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
        product.setActive(false);
        productRepo.save(product);
    }

    @Transactional
    public ProductImageDto addProductImage(Long productId, String imageUrl, String altText, boolean primary) {
        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + productId));
        if (primary) {
            product.getImages().forEach(img -> img.setPrimaryImage(false));
        }
        ProductImage img = new ProductImage();
        img.setProduct(product);
        img.setImageUrl(imageUrl);
        img.setAltText(altText);
        img.setPrimaryImage(primary);
        img.setDisplayOrder(product.getImages().size());
        product.getImages().add(img);
        productRepo.save(product);
        return new ProductImageDto(img.getId(), img.getImageUrl(), img.getAltText(), img.isPrimaryImage(), img.getDisplayOrder());
    }

    private void applyProductFields(Product product, ProductRequest req) {
        Brand brand = brandRepo.findById(req.brandId())
                .orElseThrow(() -> new BadRequestException("Invalid brandId: " + req.brandId()));
        Category category = categoryRepo.findById(req.categoryId())
                .orElseThrow(() -> new BadRequestException("Invalid categoryId: " + req.categoryId()));

        product.setName(req.name());
        product.setSlug(req.slug());
        product.setBrand(brand);
        product.setCategory(category);
        product.setPaintType(defaultStr(req.paintType(), "Interior Emulsion"));
        product.setUsageArea(defaultStr(req.usageArea(), "INTERIOR"));
        product.setFinish(defaultStr(req.finish(), "Matt"));
        product.setShortDescription(defaultStr(req.shortDescription(), req.name()));
        product.setDetailedDescription(defaultStr(req.detailedDescription(), req.shortDescription()));
        product.setSurfaceSuitability(defaultStr(req.surfaceSuitability(), "Plastered masonry walls"));
        product.setCoverage(defaultStr(req.coverage(), "Refer to product data sheet"));
        product.setApplicationInstructions(defaultStr(req.applicationInstructions(), "Follow manufacturer application guide."));
        product.setOfficialReferenceUrl(req.officialReferenceUrl());
        product.setFeatured(req.featured());
        product.setActive(req.active());
        product.setAvailabilityStatus(defaultStr(req.availabilityStatus(), "ENQUIRE_AVAILABILITY"));

        if (req.variants() != null) {
            product.getVariants().clear();
            for (VariantDto vDto : req.variants()) {
                ProductVariant v = new ProductVariant();
                v.setProduct(product);
                v.setSizeLabel(vDto.sizeLabel());
                v.setUnit(vDto.unit());
                v.setPrice(vDto.price());
                v.setStockQuantity(vDto.stockQuantity());
                v.setAvailabilityStatus(defaultStr(vDto.availabilityStatus(), product.getAvailabilityStatus()));
                product.getVariants().add(v);
            }
        }
    }

    private String defaultStr(String value, String fallback) {
        return (value == null || value.isBlank()) ? fallback : value;
    }

    public List<BrandDto> getPublicBrands() {
        return brandRepo.findByActiveTrueOrderByIdAsc().stream().map(mapper::toBrandDto).toList();
    }

    public List<BrandDto> getAllBrands() {
        return brandRepo.findAll().stream().map(mapper::toBrandDto).toList();
    }

    @Transactional
    public BrandDto saveBrand(Long id, BrandDto dto) {
        Brand b = id != null
                ? brandRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Brand not found"))
                : new Brand();
        b.setName(dto.name());
        b.setSlug(dto.slug());
        b.setTagline(dto.tagline());
        b.setDescription(dto.description());
        b.setOfficialUrl(dto.officialUrl());
        b.setLogoUrl(dto.logoUrl());
        b.setFeatured(dto.featured());
        b.setAuthorizedDealer(dto.authorizedDealer());
        b.setActive(dto.active());
        return mapper.toBrandDto(brandRepo.save(b));
    }

    public List<CategoryDto> getPublicCategories() {
        return categoryRepo.findByActiveTrueOrderByDisplayOrderAsc().stream().map(mapper::toCategoryDto).toList();
    }

    public List<CategoryDto> getAllCategories() {
        return categoryRepo.findAllByOrderByDisplayOrderAsc().stream().map(mapper::toCategoryDto).toList();
    }

    @Transactional
    public CategoryDto saveCategory(Long id, CategoryDto dto) {
        Category c = id != null
                ? categoryRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category not found"))
                : new Category();
        c.setName(dto.name());
        c.setNameHi(dto.nameHi());
        c.setSlug(dto.slug());
        c.setDescription(dto.description());
        c.setImageUrl(dto.imageUrl());
        c.setDisplayOrder(dto.displayOrder());
        c.setActive(dto.active());
        return mapper.toCategoryDto(categoryRepo.save(c));
    }

    public List<PaintColour> getPaintColours() {
        return colourRepo.findAllByOrderByIdAsc();
    }

    public List<OfferDto> getPublicOffers() {
        return offerRepo.findByActiveTrueOrderByIdDesc().stream().map(mapper::toOfferDto).toList();
    }

    public List<OfferDto> getAllOffers() {
        return offerRepo.findAllByOrderByIdDesc().stream().map(mapper::toOfferDto).toList();
    }

    @Transactional
    public OfferDto saveOffer(Long id, OfferDto dto) {
        Offer o = id != null
                ? offerRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Offer not found"))
                : new Offer();
        o.setTitle(dto.title());
        o.setSubtitle(dto.subtitle());
        o.setDiscountText(dto.discountText());
        o.setBannerImageUrl(dto.bannerImageUrl());
        o.setStartDate(dto.startDate());
        o.setExpiryDate(dto.expiryDate());
        o.setActive(dto.active());
        return mapper.toOfferDto(offerRepo.save(o));
    }

    public ShopSettings getSettings() {
        return settingsRepo.findById(1L)
                .orElseThrow(() -> new ResourceNotFoundException("Shop settings missing"));
    }

    @Transactional
    public ShopSettings updateSettings(ShopSettings updated) {
        ShopSettings s = getSettings();
        s.setShopName(updated.getShopName());
        s.setOwnerName(updated.getOwnerName());
        s.setTagline(updated.getTagline());
        s.setLocationShort(updated.getLocationShort());
        s.setAddress(updated.getAddress());
        s.setPhoneNumber(updated.getPhoneNumber());
        s.setWhatsappNumber(updated.getWhatsappNumber());
        s.setEmail(updated.getEmail());
        s.setOpeningHours(updated.getOpeningHours());
        s.setGoogleMapsEmbedUrl(updated.getGoogleMapsEmbedUrl());
        s.setGoogleMapsDirectionsUrl(updated.getGoogleMapsDirectionsUrl());
        s.setFacebookUrl(updated.getFacebookUrl());
        s.setInstagramUrl(updated.getInstagramUrl());
        s.setPriceDisplayNote(updated.getPriceDisplayNote());
        return settingsRepo.save(s);
    }

    public DashboardMetricsResponse getDashboardMetrics() {
        var recent = enquiryRepo.findTop5ByOrderByCreatedAtDesc().stream()
                .map(mapper::toEnquiryResponse).toList();
        return new DashboardMetricsResponse(
                productRepo.count(),
                categoryRepo.count(),
                brandRepo.count(),
                productRepo.countByAvailabilityStatus("IN_STOCK"),
                productRepo.countByAvailabilityStatus("ENQUIRE_AVAILABILITY"),
                productRepo.countByAvailabilityStatus("OUT_OF_STOCK"),
                enquiryRepo.count(),
                enquiryRepo.countByStatus("NEW"),
                recent
        );
    }
}
