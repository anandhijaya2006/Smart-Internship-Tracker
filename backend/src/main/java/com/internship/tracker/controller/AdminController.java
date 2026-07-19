package com.internship.tracker.controller;

import com.internship.tracker.dto.DashboardStats;
import com.internship.tracker.model.Admin;
import com.internship.tracker.model.Internship;
import com.internship.tracker.model.Student;
import com.internship.tracker.service.AdminService;
import com.internship.tracker.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final AdminService adminService;
    private final NotificationService notificationService;

    public AdminController(AdminService adminService, NotificationService notificationService) {
        this.adminService = adminService;
        this.notificationService = notificationService;
    }

    @PostMapping("/create")
    public ResponseEntity<Admin> createAdmin(@Valid @RequestBody Admin admin) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createAdmin(admin));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboardStats() {
        return ResponseEntity.ok(adminService.getGlobalDashboardStats());
    }

    @GetMapping("/students")
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(adminService.getAllStudents());
    }

    @GetMapping("/internships")
    public ResponseEntity<List<Internship>> getAllInternships() {
        return ResponseEntity.ok(adminService.getAllInternships());
    }

    @GetMapping("/stats/students")
    public ResponseEntity<Map<String, Long>> getStudentStats() {
        long count = adminService.getTotalStudents();
        return ResponseEntity.ok(Map.of("totalStudents", count));
    }

    @GetMapping("/stats/internships")
    public ResponseEntity<Map<String, Long>> getInternshipStats() {
        long count = adminService.getTotalInternships();
        return ResponseEntity.ok(Map.of("totalInternships", count));
    }

    @GetMapping("/stats/departments")
    public ResponseEntity<Map<String, Long>> getDepartmentWiseStudents() {
        return ResponseEntity.ok(adminService.getDepartmentWiseStudentCount());
    }

    @GetMapping("/stats/statuses")
    public ResponseEntity<Map<String, Long>> getStatusWiseInternships() {
        return ResponseEntity.ok(adminService.getStatusWiseInternshipCount());
    }

    @PutMapping("/students/{studentId}/toggle-status")
    public ResponseEntity<Map<String, String>> toggleStudentStatus(@PathVariable String studentId) {
        adminService.toggleStudentStatus(studentId);
        return ResponseEntity.ok(Map.of("message", "Student status updated"));
    }

    @DeleteMapping("/students/{studentId}")
    public ResponseEntity<Map<String, String>> deleteStudent(@PathVariable String studentId) {
        adminService.deleteStudent(studentId);
        return ResponseEntity.ok(Map.of("message", "Student deleted permanently"));
    }

    @PostMapping("/notifications/generate")
    public ResponseEntity<Map<String, String>> generateNotifications() {
        notificationService.generateAutomaticNotifications();
        return ResponseEntity.ok(Map.of("message", "Notifications generated successfully"));
    }
}
