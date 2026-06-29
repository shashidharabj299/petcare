package com.petcare.petcare_backend.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.petcare.petcare_backend.dto.AppointmentRequest;
import com.petcare.petcare_backend.dto.AppointmentResponse;
import com.petcare.petcare_backend.service.AppointmentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    @PreAuthorize("hasRole('OWNER')")
    public AppointmentResponse book(@Valid @RequestBody AppointmentRequest request, Authentication auth) {
        return appointmentService.bookAppointment(request, auth.getName());
    }

    @GetMapping("/my-appointments")
    @PreAuthorize("hasRole('OWNER')")
    public List<AppointmentResponse> myAppointments(Authentication auth) {
        return appointmentService.getMyAppointments(auth.getName());
    }

    @GetMapping("/unassigned")
    @PreAuthorize("hasRole('VET')")
    public List<AppointmentResponse> unassigned() {
        return appointmentService.getUnassignedAppointments();
    }

    @GetMapping("/vet-appointments")
    @PreAuthorize("hasRole('VET')")
    public List<AppointmentResponse> vetAppointments(Authentication auth) {
        return appointmentService.getVetAppointments(auth.getName());
    }

    @PutMapping("/{id}/assign")
    @PreAuthorize("hasRole('VET')")
    public AppointmentResponse assign(@PathVariable Long id, Authentication auth) {
        return appointmentService.assignVet(id, auth.getName());
    }

    @PutMapping("/{id}/complete")
    @PreAuthorize("hasRole('VET')")
    public AppointmentResponse complete(@PathVariable Long id, Authentication auth) {
        return appointmentService.completeAppointment(id, auth.getName());
    }

    @PutMapping("/{id}/cancel")
    public AppointmentResponse cancel(@PathVariable Long id, Authentication auth) {
        return appointmentService.cancelAppointment(id, auth.getName());
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<AppointmentResponse> all() {
        return appointmentService.getAllAppointments();
    }
}