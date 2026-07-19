package com.internship.tracker.service;

import com.internship.tracker.dto.SkillRecommendationRequest;
import com.internship.tracker.dto.SkillRecommendationResponse;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AiCareerService {

    private static final Map<String, SkillKnowledge> SKILL_DATABASE = new LinkedHashMap<>();

    static {
        // Backend Development
        SKILL_DATABASE.put("Java", new SkillKnowledge("Backend Developer", List.of("Spring Boot", "Hibernate", "REST API", "Microservices"), List.of("Java", "OOP", "Data Structures")));
        SKILL_DATABASE.put("Spring Boot", new SkillKnowledge("Backend Developer", List.of("Docker", "AWS", "Microservices", "Kubernetes"), List.of("Java", "Spring Boot Basics", "REST APIs")));
        SKILL_DATABASE.put("Python", new SkillKnowledge("Data Scientist", List.of("Machine Learning", "Pandas", "NumPy", "TensorFlow"), List.of("Python", "Statistics", "Data Analysis")));
        SKILL_DATABASE.put("JavaScript", new SkillKnowledge("Full Stack Developer", List.of("React", "Node.js", "TypeScript", "Express"), List.of("JavaScript", "HTML", "CSS")));
        SKILL_DATABASE.put("React", new SkillKnowledge("Frontend Developer", List.of("TypeScript", "Next.js", "Redux", "GraphQL"), List.of("JavaScript", "React Basics", "CSS")));
        SKILL_DATABASE.put("Node.js", new SkillKnowledge("Backend Developer", List.of("Express", "MongoDB", "GraphQL", "AWS Lambda"), List.of("JavaScript", "Node.js Basics", "APIs")));
        SKILL_DATABASE.put("SQL", new SkillKnowledge("Database Engineer", List.of("MongoDB", "PostgreSQL", "Database Design", "Redis"), List.of("SQL", "Database Concepts", "Data Modeling")));
        SKILL_DATABASE.put("MongoDB", new SkillKnowledge("Full Stack Developer", List.of("Mongoose", "Aggregation Pipeline", "Atlas", "Redis"), List.of("Database Basics", "CRUD Operations")));
        SKILL_DATABASE.put("TypeScript", new SkillKnowledge("Frontend Developer", List.of("Angular", "Vue.js", "Next.js", "NestJS"), List.of("JavaScript", "TypeScript Basics", "Web Development")));

        // Data Science & AI
        SKILL_DATABASE.put("Machine Learning", new SkillKnowledge("Data Scientist", List.of("Deep Learning", "NLP", "Computer Vision", "MLOps"), List.of("Python", "Statistics", "Linear Algebra")));
        SKILL_DATABASE.put("Deep Learning", new SkillKnowledge("AI Engineer", List.of("NLP", "Computer Vision", "Transformers", "PyTorch"), List.of("Machine Learning", "Python", "Neural Networks")));
        SKILL_DATABASE.put("TensorFlow", new SkillKnowledge("AI Engineer", List.of("PyTorch", "Keras", "MLOps", "Model Deployment"), List.of("Python", "Machine Learning", "Neural Networks")));
        SKILL_DATABASE.put("Pandas", new SkillKnowledge("Data Analyst", List.of("NumPy", "Matplotlib", "Seaborn", "Power BI"), List.of("Python", "Data Analysis", "Excel")));

        // Cloud & DevOps
        SKILL_DATABASE.put("Docker", new SkillKnowledge("DevOps Engineer", List.of("Kubernetes", "Jenkins", "Terraform", "CI/CD"), List.of("Linux", "Containers", "Basic Networking")));
        SKILL_DATABASE.put("AWS", new SkillKnowledge("Cloud Engineer", List.of("Azure", "GCP", "Terraform", "Kubernetes"), List.of("Cloud Basics", "Networking", "Linux")));
        SKILL_DATABASE.put("Kubernetes", new SkillKnowledge("DevOps Engineer", List.of("Helm", "Istio", "ArgoCD", "Prometheus"), List.of("Docker", "Container Orchestration", "YAML")));

        // Mobile Development
        SKILL_DATABASE.put("Kotlin", new SkillKnowledge("Android Developer", List.of("Jetpack Compose", "Flutter", "Firebase", "Material Design"), List.of("Kotlin Basics", "Android SDK", "OOP")));
        SKILL_DATABASE.put("Flutter", new SkillKnowledge("Mobile Developer", List.of("Dart", "Firebase", "React Native", "iOS Development"), List.of("Dart Basics", "Mobile UI", "State Management")));
        SKILL_DATABASE.put("Swift", new SkillKnowledge("iOS Developer", List.of("SwiftUI", "Xcode", "Core Data", "Firebase"), List.of("Swift Basics", "iOS SDK", "Mobile UI")));

        // Additional skills mapped
        SKILL_DATABASE.put("HTML", new SkillKnowledge("Frontend Developer", List.of("CSS", "JavaScript", "React", "Responsive Design"), List.of("HTML Basics", "Web Fundamentals")));
        SKILL_DATABASE.put("CSS", new SkillKnowledge("Frontend Developer", List.of("SASS", "Tailwind CSS", "Bootstrap", "Figma"), List.of("HTML", "CSS Basics", "Design")));
        SKILL_DATABASE.put("Git", new SkillKnowledge("Software Engineer", List.of("GitHub", "GitLab", "CI/CD", "Agile"), List.of("Git Basics", "Version Control")));
        SKILL_DATABASE.put("REST API", new SkillKnowledge("Backend Developer", List.of("GraphQL", "gRPC", "Microservices", "API Security"), List.of("HTTP", "APIs", "JSON")));
        SKILL_DATABASE.put("Data Structures", new SkillKnowledge("Software Engineer", List.of("Algorithms", "System Design", "Competitive Programming"), List.of("Programming Basics", "Problem Solving")));
    }

    public SkillRecommendationResponse getRecommendations(SkillRecommendationRequest request) {
        List<String> userSkills = request.getSkills() != null ? request.getSkills() : new ArrayList<>();
        String interest = request.getInterest() != null ? request.getInterest().toLowerCase() : "";
        String role = request.getRole() != null ? request.getRole().toLowerCase() : "";

        // Normalize user skills
        List<String> normalizedSkills = userSkills.stream()
                .map(String::toLowerCase)
                .collect(Collectors.toList());

        // Find matching knowledge entries
        List<Map.Entry<String, SkillKnowledge>> matchedEntries = new ArrayList<>();
        for (Map.Entry<String, SkillKnowledge> entry : SKILL_DATABASE.entrySet()) {
            String skillKey = entry.getKey().toLowerCase();
            if (normalizedSkills.contains(skillKey) || interest.contains(skillKey) || role.contains(skillKey)) {
                matchedEntries.add(entry);
            }
        }

        // Collect recommendations
        Set<String> recommendedDomains = new LinkedHashSet<>();
        Map<String, List<String>> learningRoadmap = new LinkedHashMap<>();
        Set<String> missingSkillsSet = new LinkedHashSet<>();

        for (Map.Entry<String, SkillKnowledge> entry : matchedEntries) {
            recommendedDomains.add(entry.getValue().domain);

            // Add missing skills
            for (String missingSkill : entry.getValue().missingSkills) {
                boolean isMissing = normalizedSkills.stream()
                        .noneMatch(s -> missingSkill.toLowerCase().contains(s) || s.contains(missingSkill.toLowerCase()));
                if (isMissing) {
                    missingSkillsSet.add(missingSkill);
                }
            }

            // Build learning roadmap for the domain
            learningRoadmap.put(entry.getValue().domain, entry.getValue().missingSkills);
        }

        // If no matches found, provide general recommendations
        if (matchedEntries.isEmpty()) {
            if (!normalizedSkills.isEmpty()) {
                // Give general domain recommendations based on skill categories
                recommendedDomains.add("Software Engineer");
                recommendedDomains.add("Full Stack Developer");
                recommendedDomains.add("Backend Developer");

                missingSkillsSet.add("System Design");
                missingSkillsSet.add("Data Structures & Algorithms");
                missingSkillsSet.add("Version Control (Git)");
                missingSkillsSet.add("Database Management");

                learningRoadmap.put("Software Engineer",
                        List.of("Data Structures & Algorithms", "System Design", "Version Control (Git)"));

                recommendedDomains.add("Keep building your skills");
            } else {
                // No skills provided, suggest starting path
                recommendedDomains.add("Frontend Developer");
                recommendedDomains.add("Backend Developer");
                recommendedDomains.add("Data Analyst");

                missingSkillsSet.add("HTML & CSS");
                missingSkillsSet.add("JavaScript");
                missingSkillsSet.add("Any Programming Language");
                missingSkillsSet.add("Database Basics");

                learningRoadmap.put("Getting Started",
                        List.of("Choose a programming language (Python/JavaScript/Java)",
                                "Learn the basics of web development",
                                "Build a simple project",
                                "Learn version control with Git"));
            }
        }

        // Determine recommended roles
        List<String> recommendedRoles = new ArrayList<>();
        for (String domain : recommendedDomains) {
            recommendedRoles.add(domain);
        }

        // Career advice
        String careerAdvice = generateCareerAdvice(normalizedSkills, matchedEntries);

        return SkillRecommendationResponse.builder()
                .recommendedDomains(new ArrayList<>(recommendedDomains))
                .missingSkills(new ArrayList<>(missingSkillsSet))
                .learningRoadmap(learningRoadmap)
                .recommendedRoles(recommendedRoles)
                .careerAdvice(careerAdvice)
                .build();
    }

    private String generateCareerAdvice(List<String> skills,
                                        List<Map.Entry<String, SkillKnowledge>> matchedEntries) {
        if (skills.isEmpty()) {
            return "Start by learning a programming language and building a portfolio of projects. " +
                    "Focus on fundamentals first, then specialize in a domain that interests you.";
        }

        if (matchedEntries.isEmpty()) {
            return "You have some basic skills. Consider specializing in a specific domain " +
                    "like web development, data science, or mobile development. " +
                    "Build projects to strengthen your understanding.";
        }

        Set<String> domains = matchedEntries.stream()
                .map(e -> e.getValue().domain)
                .collect(Collectors.toSet());

        if (domains.size() > 1) {
            return "Your skills span multiple domains! Consider becoming a versatile developer " +
                    "specializing in " + String.join(" and ", domains) + ". " +
                    "Focus on building end-to-end projects that combine your skills.";
        }

        String domain = domains.iterator().next();
        int totalMissing = matchedEntries.stream()
                .mapToInt(e -> e.getValue().missingSkills.size())
                .sum();

        if (totalMissing <= 2) {
            return String.format("You're well on your way to becoming a %s! " +
                    "Focus on the missing skills and build a strong portfolio. " +
                    "Consider contributing to open source projects.", domain);
        } else {
            return String.format("To become a strong %s, focus on learning the recommended skills. " +
                    "Build projects that combine your existing knowledge with new technologies. " +
                    "Practice regularly and join developer communities.", domain);
        }
    }

    // Get all skills list for reference
    public List<String> getAllKnownSkills() {
        return new ArrayList<>(SKILL_DATABASE.keySet());
    }

    private record SkillKnowledge(String domain, List<String> missingSkills, List<String> prerequisites) {}
}
