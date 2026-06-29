package com.petcare.petcare_backend.controller;

import com.petcare.petcare_backend.dto.PetRequest;
import com.petcare.petcare_backend.dto.PetResponse;
import com.petcare.petcare_backend.service.PetService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pets")
@RequiredArgsConstructor
public class PetController {

    private final PetService petService;

    @PostMapping
    public PetResponse createPet(@RequestBody PetRequest request, Authentication auth) {
        return petService.createPet(request, auth.getName());
    }

    @GetMapping("/my-pets")
    public List<PetResponse> getMyPets(Authentication auth) {
        return petService.getMyPets(auth.getName());
    }

    @GetMapping("/{id}")
    public PetResponse getPetById(@PathVariable Long id, Authentication auth) {
        return petService.getPetById(id, auth.getName());
    }

    @PutMapping("/{id}")
    public PetResponse updatePet(@PathVariable Long id, @RequestBody PetRequest request, Authentication auth) {
        return petService.updatePet(id, request, auth.getName());
    }

    @DeleteMapping("/{id}")
    public String deletePet(@PathVariable Long id, Authentication auth) {
        petService.deletePet(id, auth.getName());
        return "Pet deleted successfully";
    }
}