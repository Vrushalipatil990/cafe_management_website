package com.viorra.cafe.repository;
import com.viorra.cafe.entity.CafeTable;
import jakarta.persistence.LockModeType;
import  org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.stereotype.Repository;
import java.util.List;

import java.util.Optional;

@Repository
public interface CafeTableRepository
   extends JpaRepository<CafeTable,Long> {

    Optional<CafeTable> findByTableNumber(int tableNumber);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    List<CafeTable>
    findByActiveTrueAndCapacityGreaterThanEqualOrderByCapacityAsc(
            int guestCount
    );
}
