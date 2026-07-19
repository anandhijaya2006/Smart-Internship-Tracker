package com.internship.tracker.service;

import com.internship.tracker.exception.ResourceNotFoundException;
import com.internship.tracker.model.Internship;
import com.internship.tracker.repository.InternshipRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class InternshipService {

    private final InternshipRepository internshipRepository;
    private final StudentService studentService;

    public InternshipService(InternshipRepository internshipRepository,
                             StudentService studentService) {
        this.internshipRepository = internshipRepository;
        this.studentService = studentService;
    }

    public Internship createInternship(Internship internship) {
        if (internship.getAppliedDate() == null) {
            internship.setAppliedDate(LocalDate.now());
        }
        internship.setCreatedAt(LocalDateTime.now());
        internship.setUpdatedAt(LocalDateTime.now());
        internship.setProgressPercent(calculateProgress(internship.getStatus()));

        Internship saved = internshipRepository.save(internship);

        // Add notification
        String notification = String.format("New application submitted: %s at %s",
                internship.getInternshipRole(), internship.getCompanyName());
        studentService.addNotification(internship.getStudentId(), notification);

        return saved;
    }

    public List<Internship> getAllInternships() {
        return internshipRepository.findAll();
    }

    public List<Internship> getInternshipsByStudentId(String studentId) {
        return internshipRepository.findByStudentId(studentId);
    }

    public Internship getInternshipById(String id) {
        return internshipRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Internship", "id", id));
    }

    public Internship updateInternship(String id, Internship updatedInternship) {
        Internship existing = getInternshipById(id);

        if (updatedInternship.getCompanyName() != null) existing.setCompanyName(updatedInternship.getCompanyName());
        if (updatedInternship.getInternshipRole() != null) existing.setInternshipRole(updatedInternship.getInternshipRole());
        if (updatedInternship.getDomain() != null) existing.setDomain(updatedInternship.getDomain());
        if (updatedInternship.getLocation() != null) existing.setLocation(updatedInternship.getLocation());
        if (updatedInternship.getInternshipType() != null) existing.setInternshipType(updatedInternship.getInternshipType());
        if (updatedInternship.getStatus() != null) {
            existing.setStatus(updatedInternship.getStatus());
            existing.setProgressPercent(calculateProgress(updatedInternship.getStatus()));

            // Add notification on status change
            String notification = String.format("Application status updated to '%s' for %s at %s",
                    updatedInternship.getStatus(), existing.getInternshipRole(), existing.getCompanyName());
            studentService.addNotification(existing.getStudentId(), notification);
        }
        if (updatedInternship.getDuration() != null) existing.setDuration(updatedInternship.getDuration());
        if (updatedInternship.getStipend() != null) existing.setStipend(updatedInternship.getStipend());
        if (updatedInternship.getNotes() != null) existing.setNotes(updatedInternship.getNotes());
        if (updatedInternship.getDeadlineDate() != null) existing.setDeadlineDate(updatedInternship.getDeadlineDate());
        if (updatedInternship.getInterviewDate() != null) existing.setInterviewDate(updatedInternship.getInterviewDate());
        if (updatedInternship.getInterviewMode() != null) existing.setInterviewMode(updatedInternship.getInterviewMode());
        if (updatedInternship.getInterviewNotes() != null) existing.setInterviewNotes(updatedInternship.getInterviewNotes());
        if (updatedInternship.getOfferReceived() != null) existing.setOfferReceived(updatedInternship.getOfferReceived());
        if (updatedInternship.getOfferDate() != null) existing.setOfferDate(updatedInternship.getOfferDate());
        if (updatedInternship.getOfferDetails() != null) existing.setOfferDetails(updatedInternship.getOfferDetails());
        if (updatedInternship.getContactEmail() != null) existing.setContactEmail(updatedInternship.getContactEmail());
        if (updatedInternship.getApplicationLink() != null) existing.setApplicationLink(updatedInternship.getApplicationLink());

        existing.setUpdatedAt(LocalDateTime.now());
        return internshipRepository.save(existing);
    }

    public void deleteInternship(String id) {
        Internship internship = getInternshipById(id);
        internshipRepository.delete(internship);
    }

    public List<Internship> searchInternships(String studentId, String query) {
        List<Internship> internships = internshipRepository.findByStudentId(studentId);
        if (query == null || query.trim().isEmpty()) {
            return internships;
        }
        String lowerQuery = query.toLowerCase();
        return internships.stream()
                .filter(i -> i.getCompanyName().toLowerCase().contains(lowerQuery)
                        || i.getInternshipRole().toLowerCase().contains(lowerQuery)
                        || i.getDomain().toLowerCase().contains(lowerQuery))
                .collect(Collectors.toList());
    }

    public List<Internship> filterInternships(String studentId, String status, String type,
                                               LocalDate startDate, LocalDate endDate) {
        List<Internship> internships = internshipRepository.findByStudentId(studentId);

        if (status != null && !status.isEmpty()) {
            internships = internships.stream()
                    .filter(i -> status.equals(i.getStatus()))
                    .collect(Collectors.toList());
        }
        if (type != null && !type.isEmpty()) {
            internships = internships.stream()
                    .filter(i -> type.equals(i.getInternshipType()))
                    .collect(Collectors.toList());
        }
        if (startDate != null) {
            internships = internships.stream()
                    .filter(i -> i.getAppliedDate() != null && !i.getAppliedDate().isBefore(startDate))
                    .collect(Collectors.toList());
        }
        if (endDate != null) {
            internships = internships.stream()
                    .filter(i -> i.getAppliedDate() != null && !i.getAppliedDate().isAfter(endDate))
                    .collect(Collectors.toList());
        }

        return internships;
    }

    public List<Internship> getUpcomingDeadlines(String studentId) {
        List<Internship> internships = internshipRepository.findByStudentId(studentId);
        LocalDate today = LocalDate.now();
        LocalDate weekLater = today.plusDays(7);

        return internships.stream()
                .filter(i -> i.getDeadlineDate() != null
                        && !i.getDeadlineDate().isBefore(today)
                        && !i.getDeadlineDate().isAfter(weekLater)
                        && !"Selected".equals(i.getStatus())
                        && !"Rejected".equals(i.getStatus()))
                .collect(Collectors.toList());
    }

    public Map<String, Long> getStatusDistribution(String studentId) {
        List<Internship> internships = internshipRepository.findByStudentId(studentId);
        return internships.stream()
                .collect(Collectors.groupingBy(Internship::getStatus, Collectors.counting()));
    }

    public long getInternshipCountByStudent(String studentId) {
        return internshipRepository.countByStudentId(studentId);
    }

    public long getInternshipCountByStatus(String studentId, String status) {
        return internshipRepository.countByStudentIdAndStatus(studentId, status);
    }

    private int calculateProgress(String status) {
        return switch (status) {
            case "Applied" -> 20;
            case "Shortlisted" -> 40;
            case "Interview" -> 60;
            case "Selected" -> 100;
            case "Rejected" -> 100;
            default -> 0;
        };
    }

    // Check for upcoming deadlines and send notifications
    public void checkAndNotifyDeadlines() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);
        List<Internship> internships = internshipRepository.findByDeadlineDateBefore(tomorrow);

        for (Internship internship : internships) {
            if (!"Selected".equals(internship.getStatus()) && !"Rejected".equals(internship.getStatus())) {
                String notification = String.format("Deadline approaching for %s at %s. Apply before %s!",
                        internship.getInternshipRole(), internship.getCompanyName(),
                        internship.getDeadlineDate());
                studentService.addNotification(internship.getStudentId(), notification);
            }
        }
    }
}
