package com.maapainthouse.controller;

import com.maapainthouse.dto.CatalogDtos.*;
import com.maapainthouse.entity.ShopSettings;
import com.maapainthouse.service.CatalogService;
import com.maapainthouse.service.EnquiryService;
import com.maapainthouse.service.FileStorageService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminCatalogController {

    private final CatalogService catalogService;
    private final EnquiryService enquiryService;
    private final FileStorageService fileStorageService;

    public AdminCatalogController(
            CatalogService catalogService,
            EnquiryService enquiryService,
            FileStorageService fileStorageService
    ) {
        this.catalogService = catalogService;
        this.enquiryService = enquiryService;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping("/dashboard")
    public DashboardMetricsResponse getDashboard() {
        return catalogService.getDashboardMetrics();
    }

    @GetMapping("/products")
    public List<ProductResponse> listAllProducts() {
        return catalogService.getAllAdminProducts();
    }

    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponse createProduct(@Valid @RequestBody ProductRequest request) {
        return catalogService.createProduct(request);
    }

    @PutMapping("/products/{id}")
    public ProductResponse updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequest request
    ) {
        return catalogService.updateProduct(id, request);
    }

    @DeleteMapping("/products/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deactivateProduct(@PathVariable Long id) {
        catalogService.deleteProduct(id);
    }

    @PostMapping("/products/{id}/images")
    public ProductImageDto uploadProductImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file,
            @RequestParam(defaultValue = "true") boolean primaryImage
    ) {
        String imageUrl = fileStorageService.storeImage(file);
        return catalogService.addProductImage(id, imageUrl, file.getOriginalFilename(), primaryImage);
    }

    @GetMapping("/brands")
    public List<BrandDto> listBrands() {
        return catalogService.getAllBrands();
    }

    @PostMapping("/brands")
    @ResponseStatus(HttpStatus.CREATED)
    public BrandDto createBrand(@Valid @RequestBody BrandDto dto) {
        return catalogService.saveBrand(null, dto);
    }

    @PutMapping("/brands/{id}")
    public BrandDto updateBrand(@PathVariable Long id, @Valid @RequestBody BrandDto dto) {
        return catalogService.saveBrand(id, dto);
    }

    @GetMapping("/categories")
    public List<CategoryDto> listCategories() {
        return catalogService.getAllCategories();
    }

    @PostMapping("/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryDto createCategory(@Valid @RequestBody CategoryDto dto) {
        return catalogService.saveCategory(null, dto);
    }

    @PutMapping("/categories/{id}")
    public CategoryDto updateCategory(@PathVariable Long id, @Valid @RequestBody CategoryDto dto) {
        return catalogService.saveCategory(id, dto);
    }

    @GetMapping("/offers")
    public List<OfferDto> listOffers() {
        return catalogService.getAllOffers();
    }

    @PostMapping("/offers")
    @ResponseStatus(HttpStatus.CREATED)
    public OfferDto createOffer(@Valid @RequestBody OfferDto dto) {
        return catalogService.saveOffer(null, dto);
    }

    @PutMapping("/offers/{id}")
    public OfferDto updateOffer(@PathVariable Long id, @Valid @RequestBody OfferDto dto) {
        return catalogService.saveOffer(id, dto);
    }

    @GetMapping("/enquiries")
    public List<EnquiryResponse> listEnquiries() {
        return enquiryService.listAll();
    }

    @PatchMapping("/enquiries/{id}/status")
    public EnquiryResponse updateEnquiryStatus(
            @PathVariable Long id,
            @Valid @RequestBody EnquiryStatusRequest request
    ) {
        return enquiryService.updateStatus(id, request.status());
    }

    @PutMapping("/settings")
    public ShopSettings updateSettings(@RequestBody ShopSettings settings) {
        return catalogService.updateSettings(settings);
    }
}
