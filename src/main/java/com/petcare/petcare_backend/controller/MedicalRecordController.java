package com.petcare.petcare_backend.controller;

import com.petcare.petcare_backend.dto.MedicalRecordRequest;
import com.petcare.petcare_backend.dto.MedicalRecordResponse;
import com.petcare.petcare_backend.service.MedicalRecordService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medical-records")
@RequiredArgsConstructor
public class MedicalRecordController {

    private final MedicalRecordService medicalRecordService;

    @PostMapping
    @PreAuthorize("hasRole('VET')")
    public MedicalRecordResponse create(@RequestBody MedicalRecordRequest request, Authentication auth) {
        return medicalRecordService.createRecord(request, auth.getName());
    }

    @GetMapping("/pet/{petId}")
    public List<MedicalRecordResponse> getForPet(@PathVariable Long petId, Authentication auth) {
        return medicalRecordService.getRecordsForPet(petId, auth.getName());
    }

    @GetMapping("/{id}")
    public MedicalRecordResponse getById(@PathVariable Long id, Authentication auth) {
        return medicalRecordService.getRecordById(id, auth.getName());
    }
}