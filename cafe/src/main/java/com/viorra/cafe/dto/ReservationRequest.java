package com.viorra.cafe.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.LocalTime;

public record ReservationRequest(

        @NotBlank
        @Size(max = 60)
        String customerName,

        @NotBlank
        @Pattern(regexp = "[0-9]{10}")
        String phoneNumber,

        @Min(1)
        @Max(6)
        int guestCount,

        @NotNull
        LocalDate reservationDate,

        @NotNull
        LocalTime startTime

) {}