package com.viorra.cafe.controller;

import com.viorra.cafe.dto.ReservationResponse;
import com.viorra.cafe.entity.Reservation;
import com.viorra.cafe.service.ReservationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.viorra.cafe.dto.ReservationRequest;
import jakarta.validation.Valid;
import java.util.List;
@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    private final ReservationService reservationService;

    public ReservationController(
            ReservationService reservationService) {

        this.reservationService = reservationService;
    }

    @PostMapping
    public ResponseEntity<ReservationResponse> createReservation(
            @Valid @RequestBody ReservationRequest request) {

        Reservation reservation = new Reservation();

        reservation.setCustomerName(request.customerName());
        reservation.setPhoneNumber(request.phoneNumber());
        reservation.setGuestCount(request.guestCount());
        reservation.setReservationDate(request.reservationDate());
        reservation.setStartTime(request.startTime());

        ReservationResponse response =
                reservationService.createReservation(reservation);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
    @GetMapping
    public ResponseEntity<List<ReservationResponse>> getAllReservations() {

        return ResponseEntity.ok(
                reservationService.getAllReservations()
        );
    }
    @PatchMapping("/{id}/cancel")
    public ResponseEntity<ReservationResponse> cancelReservation(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                reservationService.cancelReservation(id)
        );
    }
}