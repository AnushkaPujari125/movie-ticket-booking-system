package com.ticketbooking.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ticketbooking.backend.entity.Booking;
import com.ticketbooking.backend.entity.Seat;
import com.ticketbooking.backend.repository.BookingRepository;
import com.ticketbooking.backend.repository.SeatRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private SeatRepository seatRepository;

    public Booking createBooking(Booking booking) {

        List<Seat> seats = booking.getSeats();

        for (Seat seat : seats) {

            Seat dbSeat = seatRepository.findById(seat.getId())
                    .orElseThrow(() -> new RuntimeException("Seat not found"));

            if (dbSeat.getStatus()) {
                throw new RuntimeException("Seat already booked");
            }

            dbSeat.setStatus(true);
            seatRepository.save(dbSeat);
        }

        booking.setBookingTime(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUser(Long userId) {

        return bookingRepository.findByUserId(userId);

    }
}