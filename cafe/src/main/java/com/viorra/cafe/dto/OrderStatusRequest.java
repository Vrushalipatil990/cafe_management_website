package com.viorra.cafe.dto;

import jakarta.validation.constraints.*;

public record OrderStatusRequest(

        @NotBlank
        @Pattern(regexp = "PREPARING|READY|COMPLETED")
        String status

) {}