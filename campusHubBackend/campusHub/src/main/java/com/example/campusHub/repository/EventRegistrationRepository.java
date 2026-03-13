package com.example.campusHub.repository;

import com.example.campusHub.entity.Event;
import com.example.campusHub.entity.EventRegistration;
import com.example.campusHub.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EventRegistrationRepository
        extends JpaRepository<EventRegistration, Long> {

    Optional<EventRegistration> findByEventAndStudent(Event event, User student);
}