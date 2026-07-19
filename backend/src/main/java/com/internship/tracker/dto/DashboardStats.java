package com.internship.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {

    private long totalApplications;
    private long appliedCount;
    private long shortlistedCount;
    private long interviewCount;
    private long selectedCount;
    private long rejectedCount;
    private Map<String, Long> statusWiseDistribution;
    private Map<String, Long> typeWiseDistribution;
    private Map<String, Long> monthlyApplications;
    private double selectionRate;
    private long totalStudents;
    private long activeInternships;
}
