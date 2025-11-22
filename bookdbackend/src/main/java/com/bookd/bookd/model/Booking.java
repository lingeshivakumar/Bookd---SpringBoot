package com.bookd.bookd.model;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String itemType; // "Movie" or "Event"
    private Long itemId;
    private String title;
    private double price;
    private LocalDateTime bookingTime = LocalDateTime.now();

    public Booking() {}

    public Booking(String itemType, Long itemId, String title, double price) {
        this.itemType = itemType;
        this.itemId = itemId;
        this.title = title;
        this.price = price;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public String getItemType() { return itemType; }
    public void setItemType(String itemType) { this.itemType = itemType; }
    public Long getItemId() { return itemId; }
    public void setItemId(Long itemId) { this.itemId = itemId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }
    public LocalDateTime getBookingTime() { return bookingTime; }
    public void setBookingTime(LocalDateTime bookingTime) { this.bookingTime = bookingTime; }
}