package com.petcare.petcare_backend.service;

import com.petcare.petcare_backend.dto.AppointmentRequest;
import com.petcare.petcare_backend.dto.AppointmentResponse;
import com.petcare.petcare_backend.entity.*;
import com.petcare.petcare_backend.repository.AppointmentRepository;
import com.petcare.petcare_backend.repository.PetRepository;
import com.petcare.petcare_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PetRepository petRepository;
    private final UserRepository userRepository;

    @Override
    public AppointmentResponse bookAppointment(AppointmentRequest request, String ownerEmail) {
        User owner = getUser(ownerEmail);

        Pet pet = petRepository.findByIdAndOwner_Email(request.getPetId(), ownerEmail)
                .orElseThrow(() -> new RuntimeException("Pet not found or does not belong to you"));

        Appointment appointment = Appointment.builder()
                .pet(pet)
                .owner(owner)
                .vet(null)
                .dateTime(request.getDateTime())
                .reason(request.getReason())
                .status(AppointmentStatus.PENDING)
                .build();

        return toResponse(appointmentRepository.save(appointment));
    }

    @Override
    public List<AppointmentResponse> getMyAppointments(String ownerEmail) {
        return appointmentRepository.findByOwner_Email(ownerEmail)
                .stream().map(this::toResponse).toList();
    }

    @Override
    public List<AppointmentResponse> getUnassignedAppointments() {
        return appointmentRepository.findByStatusAndVetIsNull(AppointmentStatus.PENDING)
                .stream().map(this::toResponse).toList();
    }

    @Override
    public List<AppointmentResponse> getVetAppointments(String vetEmail) {
        return appointmentRepository.findByVet_Email(vetEmail)
                .stream().map(this::toResponse).toList();
    }

    @Override
    public AppointmentResponse assignVet(Long appointmentId, String vetEmail) {
        User vet = getUser(vetEmail);
        Appointment appointment = getAppointment(appointmentId);

        if (appointment.getStatus() != AppointmentStatus.PENDING) {
            throw new RuntimeException("Only pending appointments can be assigned");
        }

        appointment.setVet(vet);
        appointment.setStatus(AppointmentStatus.CONFIRMED);

        return toResponse(appointmentRepository.save(appointment));
    }

    @Override
    public AppointmentResponse completeAppointment(Long appointmentId, String vetEmail) {
        Appointment appointment = getAppointment(appointmentId);

        if (appointment.getVet() == null || !appointment.getVet().getEmail().equals(vetEmail)) {
            throw new RuntimeException("Only the assigned vet can complete this appointment");
        }

        appointment.setStatus(AppointmentStatus.COMPLETED);
        return toResponse(appointmentRepository.save(appointment));
    }

    @Override
    public AppointmentResponse cancelAppointment(Long appointmentId, String requesterEmail) {
        Appointment appointment = getAppointment(appointmentId);

        User requester = getUser(requesterEmail);
        boolean isOwner = appointment.getOwner().getEmail().equals(requesterEmail);
        boolean isVetOrAdmin = requester.getRole() == Role.VET || requester.getRole() == Role.ADMIN;

        if (!isOwner && !isVetOrAdmin) {
            throw new RuntimeException("You are not authorized to cancel this appointment");
        }

        if (appointment.getStatus() == AppointmentStatus.COMPLETED) {
            throw new RuntimeException("Cannot cancel a completed appointment");
        }

        appointment.setStatus(AppointmentStatus.CANCELLED);
        return toResponse(appointmentRepository.save(appointment));
    }

    @Override
    public List<AppointmentResponse> getAllAppointments() {
        return appointmentRepository.findAll()
                .stream().map(this::toResponse).toList();
    }

    // --- helpers ---

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }

    private Appointment getAppointment(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
    }

    private AppointmentResponse toResponse(Appointment a) {
        return AppointmentResponse.builder()
                .id(a.getId())
                .petId(a.getPet().getId())
                .petName(a.getPet().getName())
                .ownerEmail(a.getOwner().getEmail())
                .vetEmail(a.getVet() != null ? a.getVet().getEmail() : null)
                .dateTime(a.getDateTime())
                .reason(a.getReason())
                .status(a.getStatus())
                .build();
    }
}