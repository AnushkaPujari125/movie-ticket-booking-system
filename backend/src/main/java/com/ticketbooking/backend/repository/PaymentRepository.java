package com.ticketbooking.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ticketbooking.backend.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}