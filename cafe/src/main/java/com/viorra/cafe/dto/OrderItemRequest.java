package com.viorra.cafe.dto;

import jakarta.validation.constraints.*;

public record OrderItemRequest(
        @NotNull
        @Positive
        Long productId,

        @Min(1)
        @Max(15)
        int quantity

) {}
