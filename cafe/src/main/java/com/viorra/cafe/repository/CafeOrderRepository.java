package com.viorra.cafe.repository;

import com.viorra.cafe.entity.CafeOrder;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import java.util.Optional;

public interface CafeOrderRepository extends JpaRepository<CafeOrder,Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<CafeOrder> findOneById(Long id);
}
