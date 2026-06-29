package com.petcare.petcare_backend.service;

import com.petcare.petcare_backend.dto.AppointmentRequest;
import com.petcare.petcare_backend.dto.AppointmentResponse;

import java.util.List;

public interface AppointmentService {

    AppointmentResponse bookAppointment(AppointmentRequest request, String ownerEmail);

    List<AppointmentResponse> getMyAppointments(String ownerEmail);

    List<AppointmentResponse> getUnassignedAppointments();

    List<AppointmentResponse> getVetAppointments(String vetEmail);

    AppointmentResponse assignVet(Long appointmentId, String vetEmail);

    AppointmentResponse completeAppointment(Long appointmentId, String vetEmail);

    AppointmentResponse cancelAppointment(Long appointmentId, String requesterEmail);

    List<AppointmentResponse> getAllAppointments();
}