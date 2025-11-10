package com.feedback.cf.response;

import java.time.Instant;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FeedbackResponse {
    Long id;
    String title;
    String content;
    Integer rating;
    Boolean isPublic;
    Long userId;
    String userName;
    Instant createdAt;
    Instant updatedAt;
}
