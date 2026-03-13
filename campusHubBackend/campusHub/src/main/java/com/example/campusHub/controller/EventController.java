package com.example.campusHub.controller;

import com.example.campusHub.dto.EventRequest;
import com.example.campusHub.entity.Event;
import com.example.campusHub.entity.User;
import com.example.campusHub.repository.UserRepository;
import com.example.campusHub.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;
    private final UserRepository userRepository;
    @PostMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public Event createMainEvent(Authentication auth,
                                 @RequestBody EventRequest request) {

        return eventService.createEvent(
                auth.getName(),
                request.getTitle(),
                request.getDescription(),
                request.getCategory(),
                java.time.LocalDate.parse(request.getDate()),
                false,
                request.getCapacity()
        );
    }

    @PostMapping("/mini")
    @PreAuthorize("hasRole('STUDENT')")
    public Event createMiniEvent(Authentication auth,
                                 @RequestBody EventRequest request) {

        return eventService.createEvent(
                auth.getName(),
                request.getTitle(),
                request.getDescription(),
                request.getCategory(),
                java.time.LocalDate.parse(request.getDate()),
                true,
                request.getCapacity()
        );
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','STUDENT')")
    public List<Event> getAllEvents() {
        return eventService.getAllEvents();
    }

    @PostMapping("/register/{eventId}")
    @PreAuthorize("hasRole('STUDENT')")
    public String registerForEvent(Authentication auth,
                                   @PathVariable Long eventId) {

        return eventService.registerForEvent(auth.getName(), eventId);
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public List<Event> getMyEvents(Authentication auth) {
        return eventService.getEventsForStudent(auth.getName());
    }

    @PostMapping("/unregister/{eventId}")
    @PreAuthorize("hasRole('STUDENT')")
    public String unregister(Authentication auth,
                             @PathVariable Long eventId) {

        return eventService.unregister(auth.getName(), eventId);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('STUDENT')")
    public User getCurrentUser(Authentication auth) {
        return userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @DeleteMapping("/mini/{eventId}")
    @PreAuthorize("hasRole('STUDENT')")
    public String deleteMiniEvent(Authentication auth,
                                  @PathVariable Long eventId) {

        return eventService.deleteMiniEvent(auth.getName(), eventId);
    }
}