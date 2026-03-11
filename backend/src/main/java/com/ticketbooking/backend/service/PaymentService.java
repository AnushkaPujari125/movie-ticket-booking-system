package com.ticketbooking.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ticketbooking.backend.entity.Payment;
import com.ticketbooking.backend.repository.PaymentRepository;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    public Payment processPayment(Payment payment) {

        payment.setTransactionId(UUID.randomUUID().toString());
        payment.setStatus("SUCCESS");
        payment.setPaymentTime(LocalDateTime.now());

        return paymentRepository.save(payment);
    }
}