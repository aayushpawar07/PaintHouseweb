package com.maapainthouse.repository;

import com.maapainthouse.entity.Offer;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OfferRepository extends JpaRepository<Offer, Long> {
    List<Offer> findByActiveTrueOrderByIdDesc();
    List<Offer> findAllByOrderByIdDesc();
}
