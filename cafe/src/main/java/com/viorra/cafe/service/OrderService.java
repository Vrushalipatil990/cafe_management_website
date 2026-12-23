package com.viorra.cafe.service;

import com.viorra.cafe.dto.*;
import com.viorra.cafe.entity.*;
import com.viorra.cafe.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.security.SecureRandom;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.nio.charset.StandardCharsets;
import java.util.HexFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class OrderService {

    private final ReservationService reservationService;
    private final ReservationRepository reservationRepository;
    private final CafeOrderRepository cafeOrderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;

    public OrderService(
            ReservationRepository reservationRepository,
            ReservationService reservationService,
            ProductRepository productRepository,
            CafeOrderRepository cafeOrderRepository,
            OrderItemRepository orderItemRepository) {

        this.reservationRepository = reservationRepository;
        this.reservationService = reservationService;
        this.productRepository = productRepository;
        this.cafeOrderRepository = cafeOrderRepository;
        this.orderItemRepository = orderItemRepository;
    }
    private String generateTrackingToken() {

        byte[] bytes = new byte[32];
        new SecureRandom().nextBytes(bytes);

        return HexFormat.of().formatHex(bytes);
    }

    private String hashToken(String token) {

        try {

            MessageDigest digest = MessageDigest.getInstance("SHA-256");

            return HexFormat.of().formatHex(
                    digest.digest(token.getBytes(StandardCharsets.UTF_8))
            );

        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
    @Transactional
    public OrderResponse create(OrderRequest request) {

        CafeOrder order = new CafeOrder();
        String trackingToken = generateTrackingToken();

        order.setTrackingTokenHash(hashToken(trackingToken));

        order.setCustomerName(request.customerName().trim());
        order.setPhoneNumber(request.phone());
        order.setInstructions(request.instructions());
        order.setOrderType(request.orderType());
        order.setOrderStatus("PENDING");

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        // Validate products and calculate prices
        for (OrderItemRequest itemRequest : request.items()) {

            product selectedProduct = productRepository
                    .findById(itemRequest.productId())
                    .orElseThrow(() ->
                            new IllegalArgumentException(
                                    "Product not found"));

            if (!selectedProduct.isAvailable()) {
                throw new IllegalArgumentException(
                        selectedProduct.getName() + " is unavailable");
            }

            BigDecimal unitPrice = selectedProduct.getPrice();

            BigDecimal totalPrice = unitPrice.multiply(
                    BigDecimal.valueOf(itemRequest.quantity()));

            OrderItem item = new OrderItem();

            item.setCafeOrder(order);
            item.setProduct(selectedProduct);
            item.setQuantity(itemRequest.quantity());
            item.setUnitPrice(unitPrice);
            item.setTotalPrice(totalPrice);

            orderItems.add(item);

            totalAmount = totalAmount.add(totalPrice);
        }

        order.setTotalAmount(totalAmount);

        ReservationResponse reservationResponse = null;

        // Handle pickup orders
        if ("PICKUP".equals(request.orderType())) {

            Integer minutes = request.pickupMinutes();

            if (minutes == null ||
                    !List.of(15, 30, 60).contains(minutes)) {

                throw new IllegalArgumentException(
                        "Invalid pickup duration");
            }

            order.setPickupTime(
                    LocalDateTime.now().plusMinutes(minutes));

        }

        // Handle reservation with pre-order
        else if ("RESERVE_PREORDER".equals(request.orderType())) {

            if (request.reservationDate() == null ||
                    request.reservationTime() == null ||
                    request.guests() == null) {

                throw new IllegalArgumentException(
                        "Reservation details are required");
            }

            Reservation reservation = new Reservation();

            reservation.setCustomerName(request.customerName());
            reservation.setPhoneNumber(request.phone());
            reservation.setGuestCount(request.guests());
            reservation.setReservationDate(
                    request.reservationDate());
            reservation.setStartTime(
                    request.reservationTime());

            reservationResponse =
                    reservationService.createReservation(reservation);

            Reservation savedReservation = reservationRepository
                    .findById(reservationResponse.id())
                    .orElseThrow(() ->
                            new IllegalArgumentException(
                                    "Reservation not found"));

            order.setReservation(savedReservation);

        } else {
            throw new IllegalArgumentException(
                    "Invalid order type");
        }

        // Save order and order items
        CafeOrder savedOrder = cafeOrderRepository.save(order);

        List<OrderItem> savedItems =
                orderItemRepository.saveAll(orderItems);

        // Convert entities into response DTOs
        List<OrderItemResponse> itemResponses = savedItems.stream()
                .map(item -> new OrderItemResponse(
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getUnitPrice(),
                        item.getTotalPrice()
                ))
                .toList();

        return new OrderResponse(
                savedOrder.getId(),
                savedOrder.getCustomerName(),
                savedOrder.getPhoneNumber(),
                savedOrder.getOrderType(),
                savedOrder.getInstructions(),
                savedOrder.getPickupTime(),
                savedOrder.getTotalAmount(),
                savedOrder.getOrderStatus(),
                savedOrder.getCreatedAt(),
                savedOrder.getCancelledAt(),
                savedOrder.getCompletedAt(),
                savedOrder.getCancellationStatus(),
                savedOrder.getCancellationRequestedAt(),
                savedOrder.getCancellationReason(),
                reservationResponse,
                itemResponses,
                trackingToken
        );


    }
    private OrderResponse toResponse(CafeOrder order) {

        List<OrderItemResponse> items = orderItemRepository
                .findByCafeOrderId(order.getId())
                .stream()
                .map(item -> new OrderItemResponse(
                        item.getProduct().getId(),
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getUnitPrice(),
                        item.getTotalPrice()
                ))
                .toList();

        ReservationResponse reservationResponse = null;

        Reservation reservation = order.getReservation();

        if (reservation != null) {

            reservationResponse = new ReservationResponse(
                    reservation.getId(),
                    reservation.getCustomerName(),
                    reservation.getPhoneNumber(),
                    reservation.getGuestCount(),
                    reservation.getReservationDate(),
                    reservation.getStartTime(),
                    reservation.getEndTime(),
                    reservation.getCafeTable().getTableNumber(),
                    reservation.getStatus()
            );
        }

        return new OrderResponse(
                order.getId(),
                order.getCustomerName(),
                order.getPhoneNumber(),
                order.getOrderType(),
                order.getInstructions(),
                order.getPickupTime(),
                order.getTotalAmount(),
                order.getOrderStatus(),
                order.getCreatedAt(),
                order.getCancelledAt(),
                order.getCompletedAt(),
                order.getCancellationStatus(),
                order.getCancellationRequestedAt(),
                order.getCancellationReason(),
                reservationResponse,
                items,
                null
        );
    }
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {

        return cafeOrderRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id) {

        CafeOrder order = cafeOrderRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found"));

        return toResponse(order);
    }

    @Transactional
    public OrderResponse cancelOrder(
            Long id, CancellationRequest request) {

        CafeOrder order = cafeOrderRepository.findOneById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Order not found"));

        return processCancellation(order, request);
    }

    @Transactional
    public OrderResponse cancelGuestOrder(
            Long id, String token, CancellationRequest request) {

        CafeOrder order = cafeOrderRepository.findOneById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found"));

        verifyTrackingToken(order, token);

        return processCancellation(order, request);
    }

    private OrderResponse processCancellation(
            CafeOrder order, CancellationRequest request) {

        String status = order.getOrderStatus();

        if (!List.of("PENDING", "PREPARING").contains(status)) {
            throw new IllegalArgumentException(
                    "This order cannot be cancelled");
        }

        if ("REQUESTED".equals(order.getCancellationStatus())) {
            throw new IllegalArgumentException(
                    "Cancellation request already submitted");
        }

        LocalDateTime now = LocalDateTime.now();

        order.setCancellationReason(request.reason());
        order.setCancellationRequestedAt(now);

        if ("PENDING".equals(status) &&
                now.isBefore(order.getCreatedAt().plusMinutes(10))) {

            order.setOrderStatus("CANCELLED");
            order.setCancellationStatus("APPROVED");
            order.setCancelledAt(now);

        } else {

            order.setCancellationStatus("REQUESTED");
        }

        return toResponse(cafeOrderRepository.save(order));
    }
    @Transactional
    public OrderResponse handleCancellationRequest(
            Long id, boolean approved) {

        CafeOrder order = cafeOrderRepository.findOneById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found"));

        if (!"REQUESTED".equals(order.getCancellationStatus())) {
            throw new IllegalArgumentException(
                    "No pending cancellation request");
        }

        if (!List.of("PENDING", "PREPARING")
                .contains(order.getOrderStatus())) {
            throw new IllegalArgumentException(
                    "Order is no longer eligible for cancellation");
        }

        if (approved) {
            order.setOrderStatus("CANCELLED");
            order.setCancellationStatus("APPROVED");
            order.setCancelledAt(LocalDateTime.now());
        } else {
            order.setCancellationStatus("REJECTED");
        }

        return toResponse(cafeOrderRepository.save(order));
    }
    @Transactional
    public OrderResponse updateOrderStatus(
            Long id, OrderStatusRequest request) {

        CafeOrder order = cafeOrderRepository.findOneById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found"));

        String currentStatus = order.getOrderStatus();
        String newStatus = request.status();

        if ("REQUESTED".equals(order.getCancellationStatus())) {
            throw new IllegalArgumentException(
                    "Resolve cancellation request first");
        }

        boolean validTransition =
                ("PENDING".equals(currentStatus) &&
                        "PREPARING".equals(newStatus)) ||

                        ("PREPARING".equals(currentStatus) &&
                                "READY".equals(newStatus)) ||

                        ("READY".equals(currentStatus) &&
                                "COMPLETED".equals(newStatus));

        if (!validTransition) {
            throw new IllegalArgumentException(
                    "Invalid order status transition");
        }

        order.setOrderStatus(newStatus);

        if ("COMPLETED".equals(newStatus)) {
            order.setCompletedAt(LocalDateTime.now());
        }

        return toResponse(cafeOrderRepository.save(order));
    }
    private void verifyTrackingToken(CafeOrder order, String token) {

        if (token == null ||
                !token.matches("[0-9a-f]{64}") ||
                order.getTrackingTokenHash() == null ||
                !MessageDigest.isEqual(
                        order.getTrackingTokenHash()
                                .getBytes(StandardCharsets.UTF_8),
                        hashToken(token)
                                .getBytes(StandardCharsets.UTF_8))) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Order not found"
            );
        }
    }

    @Transactional(readOnly = true)
    public OrderResponse trackOrder(Long id, String token) {

        CafeOrder order = cafeOrderRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found"));

        verifyTrackingToken(order, token);

        return toResponse(order);
    }
}