package com.viorra.cafe.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name="order_items")
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id",nullable = false)
    private CafeOrder cafeOrder;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="product_id" ,nullable = false)
    private product product;

    @Column(nullable = false)
    private int quantity;
    @Column(nullable = false,precision = 10, scale = 2)
    private BigDecimal unitPrice;
    @Column(nullable = false,precision = 10,scale = 2)
    private BigDecimal totalPrice;

    public Long getId() {
        return id;
    }

    public BigDecimal getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(BigDecimal totalPrice) {
        this.totalPrice = totalPrice;
    }

    public product getProduct() {
        return product;
    }

    public void setProduct(product product) {
        this.product = product;
    }

    public CafeOrder getCafeOrder() {
        return cafeOrder;
    }

    public void setCafeOrder(CafeOrder cafeOrder) {
        this.cafeOrder = cafeOrder;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(BigDecimal unitPrice) {
        this.unitPrice = unitPrice;
    }

    public OrderItem()
    {

    }
}
