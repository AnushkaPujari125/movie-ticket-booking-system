package com.ticketbooking.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ticketbooking.backend.entity.User;
import com.ticketbooking.backend.service.UserService;
import com.ticketbooking.backend.dto.LoginRequest;

@RestController
@RequestMapping("/api/auth")
//@CrossOrigin("*")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    // Register API
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userService.registerUser(user);
    }

    // Login API
    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request){

        return userService.login(request);

    }


}