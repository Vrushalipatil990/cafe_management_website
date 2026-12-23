package com.viorra.cafe.controller;

import com.viorra.cafe.dto.CancellationRequest;
import com.viorra.cafe.dto.OrderRequest;
import com.viorra.cafe.dto.OrderResponse;
import com.viorra.cafe.dto.OrderStatusRequest;
import com.viorra.cafe.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @Valid @RequestBody OrderRequest request) {

        OrderResponse response = orderService.create(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }
    @GetMapping
    public ResponseEntity<List<OrderResponse>> getAllOrders() {

        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(
            @PathVariable Long id) {

        return ResponseEntity.ok(orderService.getOrderById(id));
    }
    @PatchMapping("/{id}/cancel")
    public ResponseEntity<OrderResponse> cancelOrder(
            @PathVariable Long id,
            @Valid @RequestBody CancellationRequest request) {

        return ResponseEntity.ok(
                orderService.cancelOrder(id, request));
    }
    @PatchMapping("/{id}/cancel/approve")
    public ResponseEntity<OrderResponse> approveCancellation(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                orderService.handleCancellationRequest(id, true));
    }

    @PatchMapping("/{id}/cancel/reject")
    public ResponseEntity<OrderResponse> rejectCancellation(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                orderService.handleCancellationRequest(id, false));
    }
    @PatchMapping("/{id}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(
            @PathVariable Long id,
            @Valid @RequestBody OrderStatusRequest request) {

        return ResponseEntity.ok(
                orderService.updateOrderStatus(id, request));
    }
    @GetMapping("/{id}/track")
    public ResponseEntity<OrderResponse> trackOrder(
            @PathVariable Long id,
            @RequestHeader(value = "X-Order-Token",
                    required = false) String token) {

        return ResponseEntity.ok()
                .cacheControl(
                        org.springframework.http.CacheControl.noStore())
                .body(orderService.trackOrder(id, token));
    }

    @PatchMapping("/{id}/track/cancel")
    public ResponseEntity<OrderResponse> cancelGuestOrder(
            @PathVariable Long id,
            @RequestHeader(value = "X-Order-Token",
                    required = false) String token,
            @Valid @RequestBody CancellationRequest request) {

        return ResponseEntity.ok()
                .cacheControl(
                        org.springframework.http.CacheControl.noStore())
                .body(orderService.cancelGuestOrder(
                        id, token, request));
    }
}