package com.internship.tracker.repository;

import com.internship.tracker.model.Internship;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Aggregation;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface InternshipRepository extends MongoRepository<Internship, String> {

    List<Internship> findByStudentId(String studentId);

    List<Internship> findByStudentIdAndStatus(String studentId, String status);

    List<Internship> findByCompanyNameContainingIgnoreCase(String companyName);

    List<Internship> findByInternshipRoleContainingIgnoreCase(String role);

    List<Internship> findByDomainContainingIgnoreCase(String domain);

    List<Internship> findByStatus(String status);

    List<Internship> findByInternshipType(String internshipType);

    List<Internship> findByAppliedDateBetween(LocalDate startDate, LocalDate endDate);

    List<Internship> findByDeadlineDateBefore(LocalDate date);

    Long countByStudentId(String studentId);

    Long countByStudentIdAndStatus(String studentId, String status);

    @Aggregation(pipeline = {
            "{ $group: { _id: '$status', count: { $sum: 1 } } }"
    })
    List<Object> getStatusWiseCount();

    List<Internship> findByStudentIdAndStatusIn(String studentId, List<String> statuses);
}
