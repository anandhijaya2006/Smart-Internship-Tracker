package com.internship.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SkillRecommendationRequest {

    private List<String> skills;
    private String interest;
    private List<String> internshipHistory;
    private String role;
}
