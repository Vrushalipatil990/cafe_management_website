package com.viorra.cafe.dto;

import jakarta.validation.constraints.*;

public record CancellationRequest(

        @NotBlank
        @Size(max = 500)
        String reason

) {}