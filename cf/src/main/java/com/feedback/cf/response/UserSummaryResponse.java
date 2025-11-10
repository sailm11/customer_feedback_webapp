package com.feedback.cf.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class UserSummaryResponse {
    private Long userId;
    private String username;
    private String email;
    private int feedbackCount;
}
