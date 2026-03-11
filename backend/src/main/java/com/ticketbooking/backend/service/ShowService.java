package com.ticketbooking.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ticketbooking.backend.entity.Seat;
import com.ticketbooking.backend.entity.Show;
import com.ticketbooking.backend.repository.SeatRepository;
import com.ticketbooking.backend.repository.ShowRepository;

import java.util.ArrayList;
import java.util.List;

@Service
public class ShowService {

    @Autowired
    private ShowRepository showRepository;

    @Autowired
    private SeatRepository seatRepository;

    public Show addShow(Show show) {

        // Save show first
        Show savedShow = showRepository.save(show);

        // Generate seats automatically
        List<Seat> seats = new ArrayList<>();

        String[] rows = {"A", "B", "C"};

        for (String row : rows) {

            for (int i = 1; i <= 5; i++) {

                Seat seat = new Seat();

                seat.setSeatNumber(row + i);

                // seat initially available
                seat.setStatus(false);

                seat.setShow(savedShow);

                seats.add(seat);
            }
        }

        seatRepository.saveAll(seats);

        return savedShow;
    }

    public List<Show> getAllShows() {
        return showRepository.findAll();
    }
}