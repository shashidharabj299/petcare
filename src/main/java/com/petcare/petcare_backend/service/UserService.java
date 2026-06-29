package com.petcare.petcare_backend.service;

import com.petcare.petcare_backend.dto.LoginRequest;
import com.petcare.petcare_backend.dto.RegisterRequest;

public interface UserService {

    String register(RegisterRequest request);

    String login(LoginRequest request);
}