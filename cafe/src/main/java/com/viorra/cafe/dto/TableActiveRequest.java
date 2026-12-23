package com.viorra.cafe.dto;

import jakarta.validation.constraints.NotNull;

public record TableActiveRequest(
        @NotNull Boolean active
) {}