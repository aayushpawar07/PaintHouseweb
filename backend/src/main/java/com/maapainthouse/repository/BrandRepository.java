package com.maapainthouse.repository;

import com.maapainthouse.entity.Brand;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BrandRepository extends JpaRepository<Brand, Long> {
    List<Brand> findByActiveTrueOrderByIdAsc();
    Optional<Brand> findBySlug(String slug);
}
