package com.viorra.cafe.repository;

import com.viorra.cafe.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderItemRepository
        extends JpaRepository<OrderItem, Long> {

    List<OrderItem> findByCafeOrderId(Long orderId);
}