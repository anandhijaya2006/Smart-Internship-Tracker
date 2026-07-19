package com.internship.tracker.service;

import com.internship.tracker.model.Internship;
import com.internship.tracker.model.Student;
import com.internship.tracker.repository.InternshipRepository;
import com.internship.tracker.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class NotificationService {

    private final StudentRepository studentRepository;
    private final InternshipRepository internshipRepository;

    public NotificationService(StudentRepository studentRepository,
                               InternshipRepository internshipRepository) {
        this.studentRepository = studentRepository;
        this.internshipRepository = internshipRepository;
    }

    public List<String> getStudentNotifications(String studentId) {
        Student student = studentRepository.findById(studentId).orElse(null);
        if (student == null) return new ArrayList<>();
        return student.getNotifications() != null ? student.getNotifications() : new ArrayList<>();
    }

    public void addNotification(String studentId, String message) {
        Student student = studentRepository.findById(studentId).orElse(null);
        if (student != null) {
            List<String> notifications = student.getNotifications();
            if (notifications == null) {
                notifications = new ArrayList<>();
            }
            notifications.add(0, message);
            if (notifications.size() > 50) {
                notifications = notifications.subList(0, 50);
            }
            student.setNotifications(notifications);
            studentRepository.save(student);
        }
    }

    public void clearNotifications(String studentId) {
        Student student = studentRepository.findById(studentId).orElse(null);
        if (student != null) {
            student.setNotifications(new ArrayList<>());
            studentRepository.save(student);
        }
    }

    // Generate automatic notifications for all students
    public void generateAutomaticNotifications() {
        List<Student> students = studentRepository.findAll();
        LocalDate today = LocalDate.now();
        LocalDate nextWeek = today.plusDays(7);

        for (Student student : students) {
            List<String> notifications = new ArrayList<>();
            List<Internship> internships = internshipRepository.findByStudentId(student.getId());

            // Check for upcoming deadlines
            for (Internship internship : internships) {
                if (internship.getDeadlineDate() != null &&
                        !internship.getDeadlineDate().isBefore(today) &&
                        !internship.getDeadlineDate().isAfter(nextWeek) &&
                        !"Selected".equals(internship.getStatus()) &&
                        !"Rejected".equals(internship.getStatus())) {

                    String msg = String.format("⚠️ Deadline approaching: %s at %s - Due: %s",
                            internship.getInternshipRole(),
                            internship.getCompanyName(),
                            internship.getDeadlineDate());
                    notifications.add(msg);
                }

                // Check for upcoming interviews
                if (internship.getInterviewDate() != null &&
                        !internship.getInterviewDate().isBefore(today) &&
                        !internship.getInterviewDate().isAfter(nextWeek)) {

                    String msg = String.format("🎯 Interview scheduled: %s at %s on %s (%s)",
                            internship.getInternshipRole(),
                            internship.getCompanyName(),
                            internship.getInterviewDate(),
                            internship.getInterviewMode() != null ? internship.getInterviewMode() : "TBD");
                    notifications.add(msg);
                }
            }

            // Resume reminder
            if (student.getResumeLink() == null || student.getResumeLink().isEmpty()) {
                notifications.add("📄 Update your resume to improve your applications");
            }

            // Profile completion reminder
            if (student.getSkills() == null || student.getSkills().isEmpty()) {
                notifications.add("💡 Add your skills to get personalized career recommendations");
            }

            // Add generated notifications
            for (String notification : notifications) {
                addNotification(student.getId(), notification);
            }
        }
    }
}
