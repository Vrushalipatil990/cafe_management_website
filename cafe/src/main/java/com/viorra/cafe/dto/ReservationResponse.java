package com.viorra.cafe.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public record ReservationResponse(
        Long id,
        String customerName,
        String phoneNumber,
        int guestCount,
        LocalDate reservationDate,
        LocalTime startTime,
        LocalTime endTime,
        int tableNumber,
        String status
) {}