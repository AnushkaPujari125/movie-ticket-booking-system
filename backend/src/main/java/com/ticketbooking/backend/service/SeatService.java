package com.ticketbooking.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ticketbooking.backend.entity.Seat;
import com.ticketbooking.backend.repository.SeatRepository;

@Service
public class SeatService {

    @Autowired
    private SeatRepository seatRepository;

    public List<Seat> getSeatsByShow(Long showId) {
        return seatRepository.findByShowId(showId);
    }

    public Seat lockSeat(Long seatId) {

        Seat seat = seatRepository.findById(seatId)
                .orElseThrow(() -> new RuntimeException("Seat not found"));

        // seat already booked
        if (seat.getStatus()) {
            throw new RuntimeException("Seat already booked");
        }

        // seat already locked
        if (seat.getLockedAt() != null) {
            throw new RuntimeException("Seat already locked");
        }

        seat.setLockedAt(LocalDateTime.now());

        return seatRepository.save(seat);
    }
}