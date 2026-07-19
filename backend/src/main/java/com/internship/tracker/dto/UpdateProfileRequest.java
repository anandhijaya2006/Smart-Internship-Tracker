package com.internship.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateProfileRequest {

    private String fullName;
    private String department;
    private String year;
    private List<String> skills;
    private String resumeLink;
    private String phone;
    private String linkedInUrl;
    private String githubUrl;
    private String profilePicture;
}
