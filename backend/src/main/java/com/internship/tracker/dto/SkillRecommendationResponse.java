package com.internship.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SkillRecommendationResponse {

    private List<String> recommendedDomains;
    private List<String> missingSkills;
    private Map<String, List<String>> learningRoadmap;
    private List<String> recommendedRoles;
    private String careerAdvice;
}
