package com.maapainthouse.service;

import com.maapainthouse.dto.CatalogDtos.EnquiryRequest;
import com.maapainthouse.dto.CatalogDtos.EnquiryResponse;
import com.maapainthouse.entity.Enquiry;
import com.maapainthouse.exception.GlobalExceptionHandler.BadRequestException;
import com.maapainthouse.exception.GlobalExceptionHandler.ResourceNotFoundException;
import com.maapainthouse.mapper.CatalogMapper;
import com.maapainthouse.repository.EnquiryRepository;
import java.util.List;
import java.util.Set;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EnquiryService {

    private static final Set<String> VALID_STATUSES = Set.of("NEW", "CONTACTED", "QUOTED", "CLOSED");

    private final EnquiryRepository enquiryRepo;
    private final CatalogMapper mapper;

    public EnquiryService(EnquiryRepository enquiryRepo, CatalogMapper mapper) {
        this.enquiryRepo = enquiryRepo;
        this.mapper = mapper;
    }

    @Transactional
    public EnquiryResponse submit(EnquiryRequest req) {
        Enquiry e = new Enquiry();
        e.setCustomerName(req.customerName().trim());
        e.setPhone(req.phone().trim());
        e.setEmail(req.email());
        e.setProductId(req.productId());
        e.setProductName(req.productName());
        e.setPaintColourName(req.paintColourName());
        e.setMessage(req.message().trim());
        e.setPreferredContactMethod(req.preferredContactMethod() != null ? req.preferredContactMethod() : "WHATSAPP");
        e.setStatus("NEW");
        return mapper.toEnquiryResponse(enquiryRepo.save(e));
    }

    @Transactional(readOnly = true)
    public List<EnquiryResponse> listAll() {
        return enquiryRepo.findAllByOrderByCreatedAtDesc().stream()
                .map(mapper::toEnquiryResponse)
                .toList();
    }

    @Transactional
    public EnquiryResponse updateStatus(Long id, String status) {
        String normalized = status.trim().toUpperCase();
        if (!VALID_STATUSES.contains(normalized)) {
            throw new BadRequestException("Invalid enquiry status: " + status);
        }
        Enquiry e = enquiryRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found: " + id));
        e.setStatus(normalized);
        return mapper.toEnquiryResponse(enquiryRepo.save(e));
    }
}
