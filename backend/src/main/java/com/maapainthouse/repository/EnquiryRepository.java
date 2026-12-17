package com.maapainthouse.repository;

import com.maapainthouse.entity.Enquiry;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {
    List<Enquiry> findAllByOrderByCreatedAtDesc();
    List<Enquiry> findTop5ByOrderByCreatedAtDesc();
    long countByStatus(String status);
}
