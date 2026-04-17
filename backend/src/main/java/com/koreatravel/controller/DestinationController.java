package com.koreatravel.controller;

import com.koreatravel.dto.DestinationResponse;
import com.koreatravel.dto.RandomRequest;
import com.koreatravel.service.DestinationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/destinations")
@CrossOrigin(origins = "http://localhost:3000")
public class DestinationController {

    private final DestinationService service;

    public DestinationController(DestinationService service) {
        this.service = service;
    }

    /** 전체 목록 */
    @GetMapping
    public List<DestinationResponse> getAll() {
        return service.getAll();
    }

    /** 단건 조회 */
    @GetMapping("/{id}")
    public DestinationResponse getById(@PathVariable Long id) {
        return service.getById(id);
    }

    /**
     * 랜덤 뽑기
     * GET /api/destinations/random?tags=자연,바다/섬&exclude=1,2,3
     */
    @GetMapping("/random")
    public DestinationResponse getRandom(
            @RequestParam(defaultValue = "") List<String> tags,
            @RequestParam(defaultValue = "") List<Long> exclude
    ) {
        return service.getRandom(new RandomRequest(tags, exclude));
    }

    /** 태그 목록 */
    @GetMapping("/tags")
    public List<String> getTags() {
        return service.getTags();
    }

    /** 좋아요 */
    @PostMapping("/{id}/like")
    public ResponseEntity<DestinationResponse> like(@PathVariable Long id) {
        return ResponseEntity.ok(service.like(id));
    }
}
