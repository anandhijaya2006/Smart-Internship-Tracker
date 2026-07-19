package com.internship.tracker.service;

import com.internship.tracker.dto.AuthRequest;
import com.internship.tracker.dto.AuthResponse;
import com.internship.tracker.dto.DashboardStats;
import com.internship.tracker.exception.ResourceNotFoundException;
import com.internship.tracker.model.Admin;
import com.internship.tracker.model.Internship;
import com.internship.tracker.model.Student;
import com.internship.tracker.repository.AdminRepository;
import com.internship.tracker.repository.InternshipRepository;
import com.internship.tracker.repository.StudentRepository;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final AdminRepository adminRepository;
    private final StudentRepository studentRepository;
    private final InternshipRepository internshipRepository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder passwordEncoder;

    public AdminService(AdminRepository adminRepository,
                        StudentRepository studentRepository,
                        InternshipRepository internshipRepository,
                        JwtService jwtService) {
        this.adminRepository = adminRepository;
        this.studentRepository = studentRepository;
        this.internshipRepository = internshipRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public AuthResponse login(AuthRequest request) {
        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        String token = jwtService.generateToken(admin.getId(), admin.getEmail(), admin.getRole());

        return AuthResponse.builder()
                .token(token)
                .userId(admin.getId())
                .fullName(admin.getFullName())
                .email(admin.getEmail())
                .role(admin.getRole())
                .message("Admin login successful")
                .build();
    }

    public DashboardStats getGlobalDashboardStats() {
        List<Student> students = studentRepository.findAll();
        List<Internship> internships = internshipRepository.findAll();

        long totalStudents = students.size();
        long totalInternships = internships.size();
        long totalApplied = internships.stream().filter(i -> "Applied".equals(i.getStatus())).count();
        long totalShortlisted = internships.stream().filter(i -> "Shortlisted".equals(i.getStatus())).count();
        long totalInterview = internships.stream().filter(i -> "Interview".equals(i.getStatus())).count();
        long totalSelected = internships.stream().filter(i -> "Selected".equals(i.getStatus())).count();
        long totalRejected = internships.stream().filter(i -> "Rejected".equals(i.getStatus())).count();

        // Status distribution
        Map<String, Long> statusDist = new HashMap<>();
        statusDist.put("Applied", totalApplied);
        statusDist.put("Shortlisted", totalShortlisted);
        statusDist.put("Interview", totalInterview);
        statusDist.put("Selected", totalSelected);
        statusDist.put("Rejected", totalRejected);

        // Type distribution
        Map<String, Long> typeDist = internships.stream()
                .filter(i -> i.getInternshipType() != null)
                .collect(Collectors.groupingBy(Internship::getInternshipType, Collectors.counting()));

        // Department distribution
        Map<String, Long> deptDist = students.stream()
                .filter(s -> s.getDepartment() != null)
                .collect(Collectors.groupingBy(Student::getDepartment, Collectors.counting()));

        double selectionRate = totalInternships > 0 ? (double) totalSelected / totalInternships * 100 : 0;

        return DashboardStats.builder()
                .totalApplications(totalInternships)
                .appliedCount(totalApplied)
                .shortlistedCount(totalShortlisted)
                .interviewCount(totalInterview)
                .selectedCount(totalSelected)
                .rejectedCount(totalRejected)
                .statusWiseDistribution(statusDist)
                .typeWiseDistribution(typeDist)
                .selectionRate(selectionRate)
                .totalStudents(totalStudents)
                .activeInternships(totalInternships - totalRejected)
                .build();
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public List<Internship> getAllInternships() {
        return internshipRepository.findAll();
    }

    public long getTotalStudents() {
        return studentRepository.count();
    }

    public long getTotalInternships() {
        return internshipRepository.count();
    }

    public void toggleStudentStatus(String studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student", "id", studentId));
        student.setActive(!student.isActive());
        studentRepository.save(student);
    }

    public void deleteStudent(String studentId) {
        if (!studentRepository.existsById(studentId)) {
            throw new ResourceNotFoundException("Student", "id", studentId);
        }
        studentRepository.deleteById(studentId);
        // Also delete all internships for this student
        List<Internship> internships = internshipRepository.findByStudentId(studentId);
        internshipRepository.deleteAll(internships);
    }

    public Map<String, Long> getDepartmentWiseStudentCount() {
        List<Student> students = studentRepository.findAll();
        return students.stream()
                .filter(s -> s.getDepartment() != null)
                .collect(Collectors.groupingBy(Student::getDepartment, Collectors.counting()));
    }

    public Map<String, Long> getStatusWiseInternshipCount() {
        List<Internship> internships = internshipRepository.findAll();
        return internships.stream()
                .collect(Collectors.groupingBy(Internship::getStatus, Collectors.counting()));
    }

    public Admin createAdmin(Admin admin) {
        if (adminRepository.existsByEmail(admin.getEmail())) {
            throw new IllegalArgumentException("Admin email already exists");
        }
        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        admin.setRole("ADMIN");
        return adminRepository.save(admin);
    }
}
