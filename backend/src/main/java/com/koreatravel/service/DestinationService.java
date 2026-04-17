package com.koreatravel.service;

import com.koreatravel.domain.Destination;
import com.koreatravel.dto.DestinationResponse;
import com.koreatravel.dto.RandomRequest;
import com.koreatravel.repository.DestinationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class DestinationService {

    private final DestinationRepository repo;
    private final Random random = new Random();

    public DestinationService(DestinationRepository repo) {
        this.repo = repo;
    }

    public List<DestinationResponse> getAll() {
        return repo.findAll().stream()
                .map(DestinationResponse::from)
                .toList();
    }

    public DestinationResponse getById(Long id) {
        return repo.findById(id)
                .map(DestinationResponse::from)
                .orElseThrow(() -> new NoSuchElementException("id=" + id + " 없음"));
    }

    public DestinationResponse getRandom(RandomRequest req) {
        List<Destination> pool = req.tags().isEmpty()
                ? repo.findAll()
                : repo.findByTagsIn(req.tags());

        List<Destination> candidates = pool.stream()
                .filter(d -> !req.exclude().contains(d.getId()))
                .collect(Collectors.toList());

        if (candidates.isEmpty()) {
            throw new IllegalArgumentException("뽑을 수 있는 여행지가 없습니다.");
        }
        return DestinationResponse.from(candidates.get(random.nextInt(candidates.size())));
    }

    public List<String> getTags() {
        return repo.findAll().stream()
                .flatMap(d -> d.getTags().stream())
                .distinct()
                .sorted()
                .toList();
    }

    @Transactional
    public DestinationResponse like(Long id) {
        Destination dest = repo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("id=" + id + " 없음"));
        dest.incrementLike();
        return DestinationResponse.from(repo.save(dest));
    }
}
