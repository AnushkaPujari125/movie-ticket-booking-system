package com.ticketbooking.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ticketbooking.backend.entity.Movie;
import com.ticketbooking.backend.service.MovieService;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin("*")
public class MovieController {

    @Autowired
    private MovieService movieService;

    // Add Movie
    @PostMapping("/add")
    public Movie addMovie(@RequestBody Movie movie) {
        return movieService.addMovie(movie);
    }

    // Get All Movies
    @GetMapping("/all")
    public List<Movie> getMovies() {
        return movieService.getAllMovies();
    }

    // NEW API (safe addition)
    @GetMapping("/{id}")
    public Movie getMovieById(@PathVariable Long id) {

        return movieService.getMovieById(id);

    }
}