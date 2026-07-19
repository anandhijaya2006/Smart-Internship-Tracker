package com.internship.tracker.controller;

import com.internship.tracker.dto.DashboardStats;
import com.internship.tracker.dto.UpdateProfileRequest;
import com.internship.tracker.model.Student;
import com.internship.tracker.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable String id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }

    @PutMapping("/{id}/profile")
    public ResponseEntity<Student> updateProfile(
            @PathVariable String id,
            @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(studentService.updateProfile(id, request));
    }

    @GetMapping("/{id}/dashboard")
    public ResponseEntity<DashboardStats> getDashboard(@PathVariable String id) {
        return ResponseEntity.ok(studentService.getDashboardStats(id));
    }

    @GetMapping("/{id}/notifications")
    public ResponseEntity<List<String>> getNotifications(@PathVariable String id) {
        return ResponseEntity.ok(studentService.getNotifications(id));
    }

    @DeleteMapping("/{id}/notifications")
    public ResponseEntity<Map<String, String>> clearNotifications(@PathVariable String id) {
        studentService.clearNotifications(id);
        return ResponseEntity.ok(Map.of("message", "Notifications cleared"));
    }

    @PutMapping("/{id}/resume")
    public ResponseEntity<Student> updateResume(
            @PathVariable String id,
            @RequestBody Map<String, String> request) {
        String resumeLink = request.get("resumeLink");
        return ResponseEntity.ok(studentService.updateResumeLink(id, resumeLink));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Student>> searchStudents(@RequestParam String query) {
        return ResponseEntity.ok(studentService.searchStudents(query));
    }

    @GetMapping("/stats/count")
    public ResponseEntity<Map<String, Long>> getStudentCount() {
        long count = studentService.getStudentCount();
        return ResponseEntity.ok(Map.of("count", count));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteStudent(@PathVariable String id) {
        studentService.deleteStudent(id);
        return ResponseEntity.ok(Map.of("message", "Student account deactivated"));
    }
}
