package com.petcare.petcare_backend.service;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.petcare.petcare_backend.dto.LoginRequest;
import com.petcare.petcare_backend.dto.RegisterRequest;
import com.petcare.petcare_backend.entity.Role;
import com.petcare.petcare_backend.entity.User;
import com.petcare.petcare_backend.repository.UserRepository;
import com.petcare.petcare_backend.security.JwtUtil;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository repository;
    private final PasswordEncoder encoder;

    @Override
    public String register(RegisterRequest request) {
        if (repository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(encoder.encode(request.getPassword()))
                .role(Role.OWNER)   // forced — public register can never create VET/ADMIN
                .build();

        repository.save(user);

        return "User Registered Successfully";
    }

    @Override
    public String login(LoginRequest request) {

        Optional<User> user =
                repository.findByEmail(request.getEmail());

        if (user.isEmpty()) {
            return "Invalid Email";
        }

        if (!encoder.matches(
                request.getPassword(),
                user.get().getPassword())) {

            return "Invalid Password";
        }

        return JwtUtil.generateToken(user.get().getEmail());
    }
}