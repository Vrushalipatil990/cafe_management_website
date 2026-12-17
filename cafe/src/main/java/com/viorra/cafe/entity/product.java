package com.viorra.cafe.entity;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "product")
public class product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name_of_product", nullable = false)
    private String name;

    @Column(name = "product_description", nullable = false, length = 1500)
    private String description;

    @Column(name = "product_price", nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(name = "product_category", nullable = false)
    private String category;

    @Column(name = "imageurl",nullable = false)
    private String imageUrl;

    @Column(name = "product_available", nullable = false)
    private boolean available = true;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }

    public Long getId() {
        return id;
    }

    public product() {

    }
}