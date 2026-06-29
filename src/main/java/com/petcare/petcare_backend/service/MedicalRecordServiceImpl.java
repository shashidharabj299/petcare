package com.petcare.petcare_backend.service;

import com.petcare.petcare_backend.dto.MedicalRecordRequest;
import com.petcare.petcare_backend.dto.MedicalRecordResponse;
import com.petcare.petcare_backend.entity.*;
import com.petcare.petcare_backend.repository.AppointmentRepository;
import com.petcare.petcare_backend.repository.MedicalRecordRepository;
import com.petcare.petcare_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MedicalRecordServiceImpl implements MedicalRecordService {

    private final MedicalRecordRepository medicalRecordRepository;
    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    @Override
    public MedicalRecordResponse createRecord(MedicalRecordRequest request, String vetEmail) {
        User vet = getUser(vetEmail);

        Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        if (appointment.getVet() == null || !appointment.getVet().getEmail().equals(vetEmail)) {
            throw new RuntimeException("Only the assigned vet can write a record for this appointment");
        }

        if (appointment.getStatus() != AppointmentStatus.COMPLETED) {
            throw new RuntimeException("Appointment must be COMPLETED before a medical record can be added");
        }

        if (medicalRecordRepository.findByAppointment_Id(appointment.getId()).isPresent()) {
            throw new RuntimeException("A medical record already exists for this appointment");
        }

        MedicalRecord record = MedicalRecord.builder()
                .appointment(appointment)
                .pet(appointment.getPet())
                .vet(vet)
                .diagnosis(request.getDiagnosis())
                .treatment(request.getTreatment())
                .prescription(request.getPrescription())
                .notes(request.getNotes())
                .recordDate(LocalDateTime.now())
                .build();

        return toResponse(medicalRecordRepository.save(record));
    }

    @Override
    public List<MedicalRecordResponse> getRecordsForPet(Long petId, String requesterEmail) {
        User requester = getUser(requesterEmail);

        List<MedicalRecord> records = medicalRecordRepository.findByPet_Id(petId);

        boolean isVetOrAdmin = requester.getRole() == Role.VET || requester.getRole() == Role.ADMIN;

        if (!isVetOrAdmin) {
            // owner can only see records for pets they actually own
            records = records.stream()
                    .filter(r -> r.getPet().getOwner().getEmail().equals(requesterEmail))
                    .toList();
        }

        return records.stream().map(this::toResponse).toList();
    }

    @Override
    public MedicalRecordResponse getRecordById(Long id, String requesterEmail) {
        User requester = getUser(requesterEmail);

        MedicalRecord record = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical record not found"));

        boolean isOwner = record.getPet().getOwner().getEmail().equals(requesterEmail);
        boolean isVetOrAdmin = requester.getRole() == Role.VET || requester.getRole() == Role.ADMIN;

        if (!isOwner && !isVetOrAdmin) {
            throw new RuntimeException("You are not authorized to view this record");
        }

        return toResponse(record);
    }

    // --- helpers ---

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }

    private MedicalRecordResponse toResponse(MedicalRecord r) {
        return MedicalRecordResponse.builder()
                .id(r.getId())
                .petId(r.getPet().getId())
                .petName(r.getPet().getName())
                .vetEmail(r.getVet().getEmail())
                .appointmentId(r.getAppointment().getId())
                .diagnosis(r.getDiagnosis())
                .treatment(r.getTreatment())
                .prescription(r.getPrescription())
                .notes(r.getNotes())
                .recordDate(r.getRecordDate())
                .build();
    }
}