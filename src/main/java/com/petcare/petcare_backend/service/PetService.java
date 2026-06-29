package com.petcare.petcare_backend.service;

import com.petcare.petcare_backend.dto.PetRequest;
import com.petcare.petcare_backend.dto.PetResponse;

import java.util.List;

public interface PetService {

    PetResponse createPet(PetRequest request, String ownerEmail);

    List<PetResponse> getMyPets(String ownerEmail);

    PetResponse getPetById(Long id, String ownerEmail);

    PetResponse updatePet(Long id, PetRequest request, String ownerEmail);

    void deletePet(Long id, String ownerEmail);
}