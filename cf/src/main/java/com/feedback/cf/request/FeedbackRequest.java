package com.feedback.cf.request;

import lombok.Data;

@Data
public class FeedbackRequest {
    private String title;
    private String content;
    private Integer rating;
}
