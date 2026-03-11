
package com.ticketbooking.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ticketbooking.backend.entity.Show;
import com.ticketbooking.backend.service.ShowService;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
@CrossOrigin("*")
public class ShowController {

    @Autowired
    private ShowService showService;

    @PostMapping("/add")
    public Show addShow(@RequestBody Show show) {
        return showService.addShow(show);
    }

    @GetMapping("/all")
    public List<Show> getAllShows() {
        return showService.getAllShows();
    }
}
