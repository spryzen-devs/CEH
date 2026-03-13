package com.example.campusHub.service;

import com.example.campusHub.entity.Event;
import com.example.campusHub.entity.EventRegistration;
import com.example.campusHub.entity.User;
import com.example.campusHub.repository.EventRegistrationRepository;
import com.example.campusHub.repository.EventRepository;
import com.example.campusHub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final EventRegistrationRepository registrationRepository;

    public Event createEvent(String email,
                             String title,
                             String description,
                             String category,
                             LocalDate date,
                             boolean isMiniEvent,
                             int capacity) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Event event = new Event();
        event.setTitle(title);
        event.setDescription(description);
        event.setCategory(category);
        event.setEventDate(date);
        event.setMiniEvent(isMiniEvent);
        event.setCreatedBy(user);
        event.setCapacity(capacity);

        return eventRepository.save(event);
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    public String registerForEvent(String email, Long eventId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        if (event.getParticipants().contains(user)) {
            return "Already registered";
        }

        // 🔥 Capacity check (add this only if capacity exists)
        if (event.getParticipants().size() >= event.getCapacity()) {
            return "Event is full";
        }

        event.getParticipants().add(user);

        // 🔥 Increase engagement
        user.setEngagementScore(user.getEngagementScore() + 10);

        eventRepository.save(event);
        userRepository.save(user);

        return "Registered successfully";
    }

    public List<Event> getEventsForStudent(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return eventRepository.findAll()
                .stream()
                .filter(event -> event.getParticipants().contains(user))
                .toList();
    }

    public String unregister(String email, Long eventId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        if (!event.getParticipants().contains(user)) {
            return "Not registered";
        }

        event.getParticipants().remove(user);

        // 🔥 decrease engagement
        user.setEngagementScore(user.getEngagementScore() - 10);

        eventRepository.save(event);
        userRepository.save(user);

        return "Unregistered successfully";
    }
    public String deleteMiniEvent(String email, Long eventId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // 🔒 Must be mini event
        if (!event.isMiniEvent()) {
            return "Only mini events can be deleted by students";
        }

        // 🔒 Must be creator
        if (!event.getCreatedBy().getId().equals(user.getId())) {
            return "You are not the creator of this event";
        }

        eventRepository.delete(event);

        return "Mini event deleted successfully";
    }
}