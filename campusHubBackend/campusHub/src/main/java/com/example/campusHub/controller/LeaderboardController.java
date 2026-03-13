package com.example.campusHub.controller;

import com.example.campusHub.entity.User;
import com.example.campusHub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/leaderboard")
@RequiredArgsConstructor
public class LeaderboardController {

    private final UserRepository userRepository;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','STUDENT')")
    public List<User> getLeaderboard() {
        return userRepository.findAllByOrderByEngagementScoreDesc();
    }
}