package com.bookd.bookd.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookd.bookd.model.Movie;
import com.bookd.bookd.repository.MovieRepository;

@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@RequestMapping("/movies")
public class MovieController {

    @Autowired
    private MovieRepository movieRepository;

    // ✅ Create new event
    @PostMapping
    public Movie createMovie(@RequestBody Movie movie) {
        return movieRepository.save(movie);
    }

    // ✅ Get all events
    @GetMapping
    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    // ✅ Update an existing event
    @PutMapping("/{id}")
    public Movie updateMovie(@PathVariable Long id, @RequestBody Movie updatedMovie) {
        Optional<Movie> optionalMovie = movieRepository.findById(id);

        if (optionalMovie.isPresent()) {
            Movie existingMovie = optionalMovie.get();
            existingMovie.setTitle(updatedMovie.getTitle());
            existingMovie.setDescription(updatedMovie.getDescription());
            existingMovie.setDate(updatedMovie.getDate());
            existingMovie.setVenue(updatedMovie.getVenue());
            existingMovie.setPrice(updatedMovie.getPrice());
            return movieRepository.save(existingMovie);
        } else {
            throw new RuntimeException("Event not found with ID: " + id);
        }
    }

    // ✅ Delete an event
    @DeleteMapping("/{id}")
    public String deleteEvent(@PathVariable Long id) {
        if (movieRepository.existsById(id)) {
            movieRepository.deleteById(id);
            return "Event deleted successfully.";
        } else {
            return "Event not found.";
        }
    }
}