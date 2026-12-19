package com.viorra.cafe.service;
import com.viorra.cafe.entity.CafeTable;
import com.viorra.cafe.entity.Reservation;
import com.viorra.cafe.dto.ReservationResponse;
import com.viorra.cafe.repository.CafeTableRepository;
import com.viorra.cafe.repository.ReservationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import com.viorra.cafe.exception.TableUnavailableException;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final CafeTableRepository cafeTableRepository;

    public ReservationService(
            ReservationRepository reservationRepository,
            CafeTableRepository cafeTableRepository) {

        this.reservationRepository = reservationRepository;
        this.cafeTableRepository = cafeTableRepository;
    }
    @Transactional
    public ReservationResponse createReservation(Reservation reservation) {

        LocalDate date = reservation.getReservationDate();
        LocalTime startTime = reservation.getStartTime();
        int guestCount = reservation.getGuestCount();

        if (guestCount < 1 || guestCount > 6) {
            throw new IllegalArgumentException(
                    "Guest count must be between 1 and 6");
        }

        if (date == null || startTime == null) {
            throw new IllegalArgumentException(
                    "Date and start time are required");
        }

        if (date.isBefore(LocalDate.now()) ||
                date.isAfter(LocalDate.now().plusDays(10))) {

            throw new IllegalArgumentException(
                    "Invalid reservation date");
        }

        if (date.equals(LocalDate.now()) &&
                startTime.isBefore(LocalTime.now())) {

            throw new IllegalArgumentException(
                    "Cannot book a past time");
        }

        if (startTime.isBefore(LocalTime.of(9, 0)) ||
                startTime.isAfter(LocalTime.of(20, 0))) {

            throw new IllegalArgumentException(
                    "Invalid reservation time");
        }

        LocalTime endTime = startTime.plusHours(1);

        List<CafeTable> tables = cafeTableRepository
                .findByActiveTrueAndCapacityGreaterThanEqualOrderByCapacityAsc(
                        guestCount);

        for (CafeTable table : tables) {

            long count = reservationRepository
                    .countOverlappingReservations(
                            table.getId(),
                            date,
                            startTime,
                            endTime
                    );

            if (count == 0) {

                reservation.setCafeTable(table);
                reservation.setEndTime(endTime);
                reservation.setStatus("CONFIRMED");

                Reservation saved = reservationRepository.save(reservation);

                return toResponse(saved);
            }
        }

        throw new TableUnavailableException(
                "No tables available for the selected time");
    }
    public ReservationResponse toResponse(
            Reservation reservation) {

        return new ReservationResponse(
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
    @Transactional(readOnly = true)
    public List<ReservationResponse> getAllReservations() {

        return reservationRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }
    @Transactional
    public ReservationResponse cancelReservation(Long id) {

        Reservation reservation = reservationRepository
                .findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Reservation not found"));

        if ("CANCELLED".equals(reservation.getStatus())) {
            throw new IllegalArgumentException(
                    "Reservation is already cancelled");
        }

        reservation.setStatus("CANCELLED");

        Reservation saved =
                reservationRepository.save(reservation);

        return toResponse(saved);
    }
}