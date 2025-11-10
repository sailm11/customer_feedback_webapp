package com.feedback.cf.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.feedback.cf.request.FeedbackRequest;
import com.feedback.cf.response.FeedbackResponse;

public interface FeedbackService {

    // Create feedback for logged-in user
    FeedbackResponse createFeedback(FeedbackRequest req);

    Page<FeedbackResponse> getUserFeedbacks(Pageable pageable);

    Page<FeedbackResponse> getAllFeedbacks(Pageable pageable);

    FeedbackResponse updateFeedback(Long id, FeedbackRequest req);

    void deleteFeedback(Long id);

}
