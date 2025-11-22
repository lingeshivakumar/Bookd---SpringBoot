package com.bookd.bookd.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bookd.bookd.model.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {
}