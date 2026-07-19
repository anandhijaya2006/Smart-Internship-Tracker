package com.internship.tracker.repository;

import com.internship.tracker.model.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends MongoRepository<Student, String> {

    Optional<Student> findByEmail(String email);

    boolean existsByEmail(String email);

    List<Student> findByDepartment(String department);

    List<Student> findByYear(String year);

    List<Student> findBySkillsContaining(String skill);

    Long countByDepartment(String department);

    List<Student> findByFullNameContainingIgnoreCase(String name);
}
