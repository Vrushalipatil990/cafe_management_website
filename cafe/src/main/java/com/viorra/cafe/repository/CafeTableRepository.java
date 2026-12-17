package com.viorra.cafe.repository;
import com.viorra.cafe.entity.CafeTable;
import  org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CafeTableRepository
   extends JpaRepository<CafeTable,Long> {

    Optional<CafeTable> findByTableNumber(int tableNumber);
}
