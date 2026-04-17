package com.koreatravel.domain;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "destinations")
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(nullable = false)
    private String emoji;

    @Column(nullable = false)
    private String sub;       // 지역 (예: "서울 종로구")

    @Column(nullable = false)
    private String region;    // 광역 구분 (예: "서울", "제주")

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "destination_tags", joinColumns = @JoinColumn(name = "destination_id"))
    @Column(name = "tag")
    private List<String> tags = new ArrayList<>();

    private int likeCount = 0;

    protected Destination() {}

    public Destination(String name, String emoji, String sub, String region, List<String> tags) {
        this.name = name;
        this.emoji = emoji;
        this.sub = sub;
        this.region = region;
        this.tags = tags;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmoji() { return emoji; }
    public String getSub() { return sub; }
    public String getRegion() { return region; }
    public List<String> getTags() { return tags; }
    public int getLikeCount() { return likeCount; }
    public void incrementLike() { this.likeCount++; }
}
