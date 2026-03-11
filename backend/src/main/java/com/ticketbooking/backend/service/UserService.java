package com.ticketbooking.backend.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.ticketbooking.backend.dto.LoginRequest;
import com.ticketbooking.backend.entity.User;
import com.ticketbooking.backend.repository.UserRepository;
import com.ticketbooking.backend.security.JwtUtil;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // Register User
    public User registerUser(User user) {

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("USER");

        return userRepository.save(user);
    }

    // Login User
    public String login(LoginRequest request) {
    	 Optional<User> userOptional = userRepository.findByEmail(request.getEmail());

    	    if(userOptional.isPresent()) {

    	        User user = userOptional.get();

    	        if(passwordEncoder.matches(request.getPassword(), user.getPassword())) {

    	            return jwtUtil.generateToken(user.getEmail());
    	        }
    	    }

    	    throw new RuntimeException("Invalid email or password");

        
    }
}