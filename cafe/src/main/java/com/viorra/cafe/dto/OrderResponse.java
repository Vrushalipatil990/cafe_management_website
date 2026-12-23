package com.viorra.cafe.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(

        Long id,
        String customerName,
        String phoneNumber,
        String orderType,
        String instructions,
        LocalDateTime pickupTime,
        BigDecimal totalAmount,
        String orderStatus,
        LocalDateTime createdAt,
        LocalDateTime cancelledAt,
        LocalDateTime completedAt,
        String cancellationStatus,
        LocalDateTime cancellationRequestedAt,
        String cancellationReason,
        ReservationResponse reservation,
        List<OrderItemResponse> items,
        String trackingToken

) {}