package com.maapainthouse.repository;

import com.maapainthouse.entity.PaintColour;
import com.maapainthouse.entity.Enquiry;
import com.maapainthouse.entity.Offer;
import com.maapainthouse.entity.ShopSettings;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaintColourRepository extends JpaRepository<PaintColour, Long> {
    List<PaintColour> findAllByOrderByIdAsc();
}
