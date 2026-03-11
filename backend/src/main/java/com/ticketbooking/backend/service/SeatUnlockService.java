package com.ticketbooking.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.ticketbooking.backend.entity.Seat;
import com.ticketbooking.backend.repository.SeatRepository;

@Service
public class SeatUnlockService {

    @Autowired
    private SeatRepository seatRepository;

    @Scheduled(fixedRate = 60000)
    public void unlockExpiredSeats() {

        LocalDateTime expiryTime = LocalDateTime.now().minusMinutes(5);

        List<Seat> seats = seatRepository.findByLockedAtBefore(expiryTime);

        for (Seat seat : seats) {

            if (!seat.getStatus()) {

                seat.setLockedAt(null);

                seatRepository.save(seat);
            }
        }
    }
}