package com.internship.tracker.service;

import com.internship.tracker.dto.AuthRequest;
import com.internship.tracker.dto.AuthResponse;
import com.internship.tracker.dto.DashboardStats;
import com.internship.tracker.dto.UpdateProfileRequest;
import com.internship.tracker.exception.ResourceNotFoundException;
import com.internship.tracker.model.Internship;
import com.internship.tracker.model.Student;
import com.internship.tracker.repository.InternshipRepository;
import com.internship.tracker.repository.StudentRepository;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final InternshipRepository internshipRepository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder passwordEncoder;

    public StudentService(StudentRepository studentRepository,
                          InternshipRepository internshipRepository,
                          JwtService jwtService) {
        this.studentRepository = studentRepository;
        this.internshipRepository = internshipRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public AuthResponse register(Student student) {
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }
        student.setPassword(passwordEncoder.encode(student.getPassword()));
        student.setCreatedAt(LocalDateTime.now());
        student.setActive(true);
        student.setRole("STUDENT");

        Student saved = studentRepository.save(student);

        String token = jwtService.generateToken(saved.getId(), saved.getEmail(), saved.getRole());

        return AuthResponse.builder()
                .token(token)
                .userId(saved.getId())
                .fullName(saved.getFullName())
                .email(saved.getEmail())
                .role(saved.getRole())
                .message("Registration successful")
                .build();
    }

    public AuthResponse login(AuthRequest request) {
        Student student = studentRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), student.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        if (!student.isActive()) {
            throw new IllegalArgumentException("Account is deactivated");
        }

        String token = jwtService.generateToken(student.getId(), student.getEmail(), student.getRole());

        return AuthResponse.builder()
                .token(token)
                .userId(student.getId())
                .fullName(student.getFullName())
                .email(student.getEmail())
                .role(student.getRole())
                .message("Login successful")
                .build();
    }

    public Student getStudentById(String id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student", "id", id));
    }

    public Student updateProfile(String id, UpdateProfileRequest request) {
        Student student = getStudentById(id);

        if (request.getFullName() != null) student.setFullName(request.getFullName());
        if (request.getDepartment() != null) student.setDepartment(request.getDepartment());
        if (request.getYear() != null) student.setYear(request.getYear());
        if (request.getSkills() != null) student.setSkills(request.getSkills());
        if (request.getResumeLink() != null) student.setResumeLink(request.getResumeLink());
        if (request.getPhone() != null) student.setPhone(request.getPhone());
        if (request.getLinkedInUrl() != null) student.setLinkedInUrl(request.getLinkedInUrl());
        if (request.getGithubUrl() != null) student.setGithubUrl(request.getGithubUrl());
        if (request.getProfilePicture() != null) student.setProfilePicture(request.getProfilePicture());

        student.setUpdatedAt(LocalDateTime.now());
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public DashboardStats getDashboardStats(String studentId) {
        List<Internship> internships = internshipRepository.findByStudentId(studentId);

        long total = internships.size();
        long applied = internships.stream().filter(i -> "Applied".equals(i.getStatus())).count();
        long shortlisted = internships.stream().filter(i -> "Shortlisted".equals(i.getStatus())).count();
        long interview = internships.stream().filter(i -> "Interview".equals(i.getStatus())).count();
        long selected = internships.stream().filter(i -> "Selected".equals(i.getStatus())).count();
        long rejected = internships.stream().filter(i -> "Rejected".equals(i.getStatus())).count();

        // Status distribution
        Map<String, Long> statusDist = new HashMap<>();
        statusDist.put("Applied", applied);
        statusDist.put("Shortlisted", shortlisted);
        statusDist.put("Interview", interview);
        statusDist.put("Selected", selected);
        statusDist.put("Rejected", rejected);

        // Type distribution
        Map<String, Long> typeDist = internships.stream()
                .collect(Collectors.groupingBy(Internship::getInternshipType, Collectors.counting()));

        double selectionRate = total > 0 ? (double) selected / total * 100 : 0;

        return DashboardStats.builder()
                .totalApplications(total)
                .appliedCount(applied)
                .shortlistedCount(shortlisted)
                .interviewCount(interview)
                .selectedCount(selected)
                .rejectedCount(rejected)
                .statusWiseDistribution(statusDist)
                .typeWiseDistribution(typeDist)
                .selectionRate(selectionRate)
                .activeInternships(total - rejected)
                .build();
    }

    public void addNotification(String studentId, String notification) {
        Student student = getStudentById(studentId);
        List<String> notifications = student.getNotifications();
        if (notifications == null) {
            notifications = new ArrayList<>();
        }
        notifications.add(0, notification); // Add to front
        if (notifications.size() > 50) {
            notifications = notifications.subList(0, 50);
        }
        student.setNotifications(notifications);
        studentRepository.save(student);
    }

    public List<String> getNotifications(String studentId) {
        Student student = getStudentById(studentId);
        return student.getNotifications() != null ? student.getNotifications() : new ArrayList<>();
    }

    public void clearNotifications(String studentId) {
        Student student = getStudentById(studentId);
        student.setNotifications(new ArrayList<>());
        studentRepository.save(student);
    }

    public void deleteStudent(String id) {
        Student student = getStudentById(id);
        student.setActive(false);
        student.setUpdatedAt(LocalDateTime.now());
        studentRepository.save(student);
    }

    public List<Student> searchStudents(String query) {
        return studentRepository.findByFullNameContainingIgnoreCase(query);
    }

    public long getStudentCount() {
        return studentRepository.count();
    }

    public Map<String, Long> getDepartmentWiseCount() {
        List<Student> students = studentRepository.findAll();
        return students.stream()
                .filter(s -> s.getDepartment() != null)
                .collect(Collectors.groupingBy(Student::getDepartment, Collectors.counting()));
    }

    public Student updateResumeLink(String studentId, String resumeLink) {
        Student student = getStudentById(studentId);
        student.setResumeLink(resumeLink);
        student.setUpdatedAt(LocalDateTime.now());
        return studentRepository.save(student);
    }
}
