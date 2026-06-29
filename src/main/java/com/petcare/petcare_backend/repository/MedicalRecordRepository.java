package com.petcare.petcare_backend.repository;

import com.petcare.petcare_backend.entity.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {

    List<MedicalRecord> findByPet_Id(Long petId);

    Optional<MedicalRecord> findByAppointment_Id(Long appointmentId);
}