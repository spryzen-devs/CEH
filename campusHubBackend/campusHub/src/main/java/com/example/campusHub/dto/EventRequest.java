package com.example.campusHub.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EventRequest {

    private String title;
    private String description;
    private String category;
    private String date;   // we'll parse to LocalDate
    private int capacity;
}