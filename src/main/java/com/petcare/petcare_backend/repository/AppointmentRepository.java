package com.petcare.petcare_backend.repository;

import com.petcare.petcare_backend.entity.Appointment;
import com.petcare.petcare_backend.entity.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByOwner_Email(String email);

    List<Appointment> findByVet_Email(String email);

    List<Appointment> findByStatusAndVetIsNull(AppointmentStatus status);

    Optional<Appointment> findByIdAndOwner_Email(Long id, String email);
}