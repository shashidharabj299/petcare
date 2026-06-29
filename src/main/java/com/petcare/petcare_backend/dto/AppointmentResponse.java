package com.petcare.petcare_backend.dto;

import com.petcare.petcare_backend.entity.AppointmentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AppointmentResponse {
    private Long id;
    private Long petId;
    private String petName;
    private String ownerEmail;
    private String vetEmail;       // null until assigned
    private LocalDateTime dateTime;
    private String reason;
    private AppointmentStatus status;
}