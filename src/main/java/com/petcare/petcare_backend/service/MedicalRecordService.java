package com.petcare.petcare_backend.service;

import com.petcare.petcare_backend.dto.MedicalRecordRequest;
import com.petcare.petcare_backend.dto.MedicalRecordResponse;

import java.util.List;

public interface MedicalRecordService {

    MedicalRecordResponse createRecord(MedicalRecordRequest request, String vetEmail);

    List<MedicalRecordResponse> getRecordsForPet(Long petId, String requesterEmail);

    MedicalRecordResponse getRecordById(Long id, String requesterEmail);
}