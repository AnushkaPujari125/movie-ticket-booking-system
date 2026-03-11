package com.ticketbooking.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ticketbooking.backend.entity.Theatre;
import com.ticketbooking.backend.service.TheatreService;

@RestController
@RequestMapping("/api/theatres")
@CrossOrigin("*")
public class TheatreController {

    @Autowired
    private TheatreService theatreService;

    @PostMapping
    public Theatre addTheatre(@RequestBody Theatre theatre) {
        return theatreService.addTheatre(theatre);
    }

    @GetMapping
    public List<Theatre> getAllTheatres() {
        return theatreService.getAllTheatres();
    }

    @GetMapping("/location/{location}")
    public List<Theatre> getTheatresByLocation(@PathVariable String location) {
        return theatreService.getTheatresByLocation(location);
    }

}