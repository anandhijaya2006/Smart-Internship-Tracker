package com.internship.tracker.controller;

import com.internship.tracker.dto.AuthRequest;
import com.internship.tracker.dto.AuthResponse;
import com.internship.tracker.model.Student;
import com.internship.tracker.service.AdminService;
import com.internship.tracker.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final StudentService studentService;
    private final AdminService adminService;

    public AuthController(StudentService studentService, AdminService adminService) {
        this.studentService = studentService;
        this.adminService = adminService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody Student student) {
        AuthResponse response = studentService.register(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        if ("ADMIN".equalsIgnoreCase(request.getRole())) {
            AuthResponse response = adminService.login(request);
            return ResponseEntity.ok(response);
        }
        AuthResponse response = studentService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout() {
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }
}
