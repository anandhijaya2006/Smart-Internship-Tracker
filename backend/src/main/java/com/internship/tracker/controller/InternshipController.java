package com.internship.tracker.controller;

import com.internship.tracker.model.Internship;
import com.internship.tracker.service.InternshipService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/internships")
public class InternshipController {

    private final InternshipService internshipService;

    public InternshipController(InternshipService internshipService) {
        this.internshipService = internshipService;
    }

    @PostMapping
    public ResponseEntity<Internship> createInternship(@Valid @RequestBody Internship internship) {
        return ResponseEntity.status(HttpStatus.CREATED).body(internshipService.createInternship(internship));
    }

    @GetMapping
    public ResponseEntity<List<Internship>> getAllInternships() {
        return ResponseEntity.ok(internshipService.getAllInternships());
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Internship>> getInternshipsByStudent(@PathVariable String studentId) {
        return ResponseEntity.ok(internshipService.getInternshipsByStudentId(studentId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Internship> getInternshipById(@PathVariable String id) {
        return ResponseEntity.ok(internshipService.getInternshipById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Internship> updateInternship(
            @PathVariable String id,
            @RequestBody Internship internship) {
        return ResponseEntity.ok(internshipService.updateInternship(id, internship));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteInternship(@PathVariable String id) {
        internshipService.deleteInternship(id);
        return ResponseEntity.ok(Map.of("message", "Internship deleted successfully"));
    }

    @GetMapping("/student/{studentId}/search")
    public ResponseEntity<List<Internship>> searchInternships(
            @PathVariable String studentId,
            @RequestParam String query) {
        return ResponseEntity.ok(internshipService.searchInternships(studentId, query));
    }

    @GetMapping("/student/{studentId}/filter")
    public ResponseEntity<List<Internship>> filterInternships(
            @PathVariable String studentId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return ResponseEntity.ok(
                internshipService.filterInternships(studentId, status, type, startDate, endDate));
    }

    @GetMapping("/student/{studentId}/deadlines")
    public ResponseEntity<List<Internship>> getUpcomingDeadlines(@PathVariable String studentId) {
        return ResponseEntity.ok(internshipService.getUpcomingDeadlines(studentId));
    }

    @GetMapping("/student/{studentId}/stats")
    public ResponseEntity<Map<String, Long>> getStatusDistribution(@PathVariable String studentId) {
        return ResponseEntity.ok(internshipService.getStatusDistribution(studentId));
    }

    @GetMapping("/student/{studentId}/count")
    public ResponseEntity<Map<String, Long>> getInternshipCount(@PathVariable String studentId) {
        long count = internshipService.getInternshipCountByStudent(studentId);
        return ResponseEntity.ok(Map.of("count", count));
    }
}
