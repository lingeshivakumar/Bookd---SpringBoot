package com.bookd.bookd.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bookd.bookd.model.Movie;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {
}