package com.petcare.petcare_backend.controller;

import com.petcare.petcare_backend.dto.CreateUserRequest;
import com.petcare.petcare_backend.entity.Role;
import com.petcare.petcare_backend.entity.User;
import com.petcare.petcare_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final PasswordEncoder encoder;

    @PostMapping("/create-vet")
    public String createVet(@RequestBody CreateUserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        User vet = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(encoder.encode(request.getPassword()))
                .role(Role.VET)   // forced — this endpoint only ever creates vets
                .build();

        userRepository.save(vet);
        return "Vet account created successfully";
    }

    @GetMapping("/vets")
    public List<String> listVets() {
        return userRepository.findAll()
                .stream()
                .filter(u -> u.getRole() == Role.VET)
                .map(User::getEmail)
                .collect(Collectors.toList());
    }
}