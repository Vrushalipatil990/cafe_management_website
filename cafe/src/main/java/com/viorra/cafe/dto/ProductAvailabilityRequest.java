package com.viorra.cafe.dto;

import jakarta.validation.constraints.NotNull;

public record ProductAvailabilityRequest(
        @NotNull Boolean available
) {}