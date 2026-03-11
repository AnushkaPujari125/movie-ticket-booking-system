package com.ticketbooking.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ticketbooking.backend.entity.Seat;
import com.ticketbooking.backend.service.SeatService;

@RestController
@RequestMapping("/api/seats")
@CrossOrigin("*")
public class SeatController {

    @Autowired
    private SeatService seatService;

    @GetMapping("/show/{showId}")
    public List<Seat> getSeats(@PathVariable Long showId) {
        return seatService.getSeatsByShow(showId);
    }

    @PutMapping("/lock/{seatId}")
    public Seat lockSeat(@PathVariable Long seatId) {
        return seatService.lockSeat(seatId);
    }
}