package com.internship.tracker.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "internships")
public class Internship {

    @Id
    private String id;

    @NotBlank(message = "Student ID is required")
    private String studentId;

    private String studentName;

    @NotBlank(message = "Company name is required")
    private String companyName;

    @NotBlank(message = "Internship role is required")
    private String internshipRole;

    @NotBlank(message = "Domain is required")
    private String domain;

    private String location;

    @NotBlank(message = "Internship type is required")
    private String internshipType; // Remote, Hybrid, Offline

    private LocalDate appliedDate;

    private LocalDate deadlineDate;

    @Builder.Default
    private String status = "Applied"; // Applied, Shortlisted, Interview, Selected, Rejected

    private String duration;

    @Positive(message = "Stipend must be positive")
    private Double stipend;

    @Builder.Default
    private String currency = "USD";

    private String notes;

    private String contactEmail;

    private String applicationLink;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    private LocalDateTime updatedAt;

    @Builder.Default
    private Integer progressPercent = 0;

    // Interview tracking
    private LocalDate interviewDate;
    private String interviewMode; // Online/Offline
    private String interviewNotes;

    // Offer details
    private Boolean offerReceived;
    private LocalDate offerDate;
    private String offerDetails;
}
