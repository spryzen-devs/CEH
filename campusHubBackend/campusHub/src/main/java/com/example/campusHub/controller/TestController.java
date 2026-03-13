package com.example.campusHub.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/test")
    public String test(Authentication authentication) {
        return "Logged in as: " + authentication.getName()
                + " | Roles: " + authentication.getAuthorities();
    }
}