package com.petcare.petcare_backend.service;

import com.petcare.petcare_backend.dto.PetRequest;
import com.petcare.petcare_backend.dto.PetResponse;
import com.petcare.petcare_backend.entity.Pet;
import com.petcare.petcare_backend.entity.User;
import com.petcare.petcare_backend.repository.PetRepository;
import com.petcare.petcare_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PetServiceImpl implements PetService {

    private final PetRepository petRepository;
    private final UserRepository userRepository;

    @Override
    public PetResponse createPet(PetRequest request, String ownerEmail) {
        User owner = getOwner(ownerEmail);

        Pet pet = Pet.builder()
                .name(request.getName())
                .species(request.getSpecies())
                .breed(request.getBreed())
                .age(request.getAge())
                .gender(request.getGender())
                .weight(request.getWeight())
                .allergies(request.getAllergies())
                .vaccinated(request.getVaccinated())
                .owner(owner)
                .build();

        return toResponse(petRepository.save(pet));
    }

    @Override
    public List<PetResponse> getMyPets(String ownerEmail) {
        return petRepository.findByOwner_Email(ownerEmail)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public PetResponse getPetById(Long id, String ownerEmail) {
        Pet pet = getOwnedPet(id, ownerEmail);
        return toResponse(pet);
    }

    @Override
    public PetResponse updatePet(Long id, PetRequest request, String ownerEmail) {
        Pet pet = getOwnedPet(id, ownerEmail);

        pet.setName(request.getName());
        pet.setSpecies(request.getSpecies());
        pet.setBreed(request.getBreed());
        pet.setAge(request.getAge());
        pet.setGender(request.getGender());
        pet.setWeight(request.getWeight());
        pet.setAllergies(request.getAllergies());
        pet.setVaccinated(request.getVaccinated());

        return toResponse(petRepository.save(pet));
    }

    @Override
    public void deletePet(Long id, String ownerEmail) {
        Pet pet = getOwnedPet(id, ownerEmail);
        petRepository.delete(pet);
    }

    // --- helpers ---

    private User getOwner(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }

    private Pet getOwnedPet(Long id, String ownerEmail) {
        return petRepository.findByIdAndOwner_Email(id, ownerEmail)
                .orElseThrow(() -> new RuntimeException("Pet not found or does not belong to you"));
    }

    private PetResponse toResponse(Pet pet) {
        return PetResponse.builder()
                .id(pet.getId())
                .name(pet.getName())
                .species(pet.getSpecies())
                .breed(pet.getBreed())
                .age(pet.getAge())
                .gender(pet.getGender())
                .weight(pet.getWeight())
                .allergies(pet.getAllergies())
                .vaccinated(pet.getVaccinated())
                .ownerEmail(pet.getOwner().getEmail())
                .build();
    }
}