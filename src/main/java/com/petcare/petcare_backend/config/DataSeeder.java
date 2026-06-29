package com.petcare.petcare_backend.config;

import com.petcare.petcare_backend.entity.Role;
import com.petcare.petcare_backend.entity.User;
import com.petcare.petcare_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) {
        if (userRepository.findByEmail("admin@petcare.com").isEmpty()) {
            User admin = User.builder()
                    .name("System Admin")
                    .email("admin@petcare.com")
                    .password(encoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .build();

            userRepository.save(admin);
            System.out.println(">>> Default admin created: admin@petcare.com / admin123");
        }
    }
}