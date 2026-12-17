package com.maapainthouse.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "paint_colours")
public class PaintColour {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(name = "hex_code", nullable = false, length = 16)
    private String hexCode;

    @Column(nullable = false, length = 80)
    private String family;

    @Column(nullable = false)
    private boolean trending = false;

    @Column(name = "recommended_room", length = 140)
    private String recommendedRoom;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getHexCode() { return hexCode; }
    public void setHexCode(String hexCode) { this.hexCode = hexCode; }
    public String getFamily() { return family; }
    public void setFamily(String family) { this.family = family; }
    public boolean isTrending() { return trending; }
    public void setTrending(boolean trending) { this.trending = trending; }
    public String getRecommendedRoom() { return recommendedRoom; }
    public void setRecommendedRoom(String recommendedRoom) { this.recommendedRoom = recommendedRoom; }
}
