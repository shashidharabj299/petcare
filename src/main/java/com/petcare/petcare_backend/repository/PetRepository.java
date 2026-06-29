package com.petcare.petcare_backend.repository;

import com.petcare.petcare_backend.entity.Pet;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PetRepository extends JpaRepository<Pet, Long> {

    List<Pet> findByOwner_Email(String email);

    Optional<Pet> findByIdAndOwner_Email(Long id, String email);
}