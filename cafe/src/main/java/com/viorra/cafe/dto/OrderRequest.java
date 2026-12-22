package com.viorra.cafe.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public record OrderRequest(

        @NotBlank
        @Size(max = 60)
        String customerName,

        @NotBlank
        @Pattern(regexp = "[0-9]{10}")
        String phone,

        @NotBlank
        @Pattern(regexp = "PICKUP|RESERVE_PREORDER")
        String orderType,

        @Size(max = 500)
        String instructions,

        Integer pickupMinutes,

        LocalDate reservationDate,

        LocalTime reservationTime,

        Integer guests,

        @NotEmpty
        List<@NotNull @Valid OrderItemRequest> items

) {}