package com.maapainthouse.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "shop_settings")
public class ShopSettings {
    @Id
    private Long id = 1L;

    @Column(name = "shop_name", nullable = false, length = 160)
    private String shopName;

    @Column(name = "owner_name", length = 120)
    private String ownerName;

    @Column(nullable = false, length = 220)
    private String tagline;

    @Column(name = "location_short", nullable = false, length = 160)
    private String locationShort;

    @Column(nullable = false, length = 400)
    private String address;

    @Column(name = "phone_number", nullable = false, length = 80)
    private String phoneNumber;

    @Column(name = "whatsapp_number", length = 60)
    private String whatsappNumber;

    @Column(length = 160)
    private String email;

    @Column(name = "opening_hours", nullable = false, length = 220)
    private String openingHours;

    @Column(name = "google_maps_embed_url", length = 600)
    private String googleMapsEmbedUrl;

    @Column(name = "google_maps_directions_url", length = 600)
    private String googleMapsDirectionsUrl;

    @Column(name = "facebook_url", length = 300)
    private String facebookUrl;

    @Column(name = "instagram_url", length = 300)
    private String instagramUrl;

    @Column(name = "price_display_note", length = 300)
    private String priceDisplayNote;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    @PreUpdate
    void onSave() {
        updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getShopName() { return shopName; }
    public void setShopName(String shopName) { this.shopName = shopName; }
    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getLocationShort() { return locationShort; }
    public void setLocationShort(String locationShort) { this.locationShort = locationShort; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public String getWhatsappNumber() { return whatsappNumber; }
    public void setWhatsappNumber(String whatsappNumber) { this.whatsappNumber = whatsappNumber; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getOpeningHours() { return openingHours; }
    public void setOpeningHours(String openingHours) { this.openingHours = openingHours; }
    public String getGoogleMapsEmbedUrl() { return googleMapsEmbedUrl; }
    public void setGoogleMapsEmbedUrl(String googleMapsEmbedUrl) { this.googleMapsEmbedUrl = googleMapsEmbedUrl; }
    public String getGoogleMapsDirectionsUrl() { return googleMapsDirectionsUrl; }
    public void setGoogleMapsDirectionsUrl(String googleMapsDirectionsUrl) { this.googleMapsDirectionsUrl = googleMapsDirectionsUrl; }
    public String getFacebookUrl() { return facebookUrl; }
    public void setFacebookUrl(String facebookUrl) { this.facebookUrl = facebookUrl; }
    public String getInstagramUrl() { return instagramUrl; }
    public void setInstagramUrl(String instagramUrl) { this.instagramUrl = instagramUrl; }
    public String getPriceDisplayNote() { return priceDisplayNote; }
    public void setPriceDisplayNote(String priceDisplayNote) { this.priceDisplayNote = priceDisplayNote; }
}
