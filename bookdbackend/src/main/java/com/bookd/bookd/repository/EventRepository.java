package com.bookd.bookd.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bookd.bookd.model.Event;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
}