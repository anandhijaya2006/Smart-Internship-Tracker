package com.internship.tracker.controller;

import com.internship.tracker.dto.SkillRecommendationRequest;
import com.internship.tracker.dto.SkillRecommendationResponse;
import com.internship.tracker.service.AiCareerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/ai")
public class AiCareerController {

    private final AiCareerService aiCareerService;

    public AiCareerController(AiCareerService aiCareerService) {
        this.aiCareerService = aiCareerService;
    }

    @PostMapping("/recommendations")
    public ResponseEntity<SkillRecommendationResponse> getRecommendations(
            @RequestBody SkillRecommendationRequest request) {
        return ResponseEntity.ok(aiCareerService.getRecommendations(request));
    }

    @GetMapping("/skills")
    public ResponseEntity<List<String>> getAllKnownSkills() {
        return ResponseEntity.ok(aiCareerService.getAllKnownSkills());
    }
}
