package com.koreatravel.dto;

import com.koreatravel.domain.Destination;
import java.util.List;

public record DestinationResponse(
        Long id,
        String name,
        String emoji,
        String sub,
        String region,
        List<String> tags,
        int likeCount
) {
    public static DestinationResponse from(Destination d) {
        return new DestinationResponse(
                d.getId(), d.getName(), d.getEmoji(),
                d.getSub(), d.getRegion(), d.getTags(), d.getLikeCount()
        );
    }
}
