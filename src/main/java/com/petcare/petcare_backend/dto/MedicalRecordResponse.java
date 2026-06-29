package com.petcare.petcare_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicalRecordResponse {
    private Long id;
    private Long petId;
    private String petName;
    private String vetEmail;
    private Long appointmentId;
    private String diagnosis;
    private String treatment;
    private String prescription;
    private String notes;
    private LocalDateTime recordDate;
}