package com.viorra.cafe.repository;
import com.viorra.cafe.entity.Reservation;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;

@Repository


public interface ReservationRepository extends JpaRepository<Reservation ,Long> {
    @Query("""
        SELECT COUNT(r) FROM Reservation r
        WHERE r.cafeTable.id = :tableId
        AND r.reservationDate = :date
        AND r.status = 'CONFIRMED'
        AND r.startTime < :endTime
        AND r.endTime > :startTime
        """)
    long countOverlappingReservations(
            @Param("tableId") Long tableId,
            @Param("date") LocalDate date,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime
    );
}
