package com.koreatravel.repository;

import com.koreatravel.domain.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface DestinationRepository extends JpaRepository<Destination, Long> {

    @Query("SELECT DISTINCT d FROM Destination d JOIN d.tags t WHERE t IN :tags")
    List<Destination> findByTagsIn(@Param("tags") List<String> tags);
}
