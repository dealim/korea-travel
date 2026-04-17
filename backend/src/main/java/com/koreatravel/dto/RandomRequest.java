package com.koreatravel.dto;

import java.util.List;

public record RandomRequest(
        List<String> tags,
        List<Long> exclude
) {
    public RandomRequest {
        if (tags == null) tags = List.of();
        if (exclude == null) exclude = List.of();
    }
}
