package com.feedback.cf.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.feedback.cf.request.FeedbackRequest;
import com.feedback.cf.response.FeedbackResponse;
import com.feedback.cf.response.UserSummaryResponse;

public interface AdminService {
    Page<UserSummaryResponse> getAllUsers(Pageable pageable);

    Page<FeedbackResponse> getAllFeedbacks(Pageable pageable);

    Page<FeedbackResponse> getFeedbacksByUser(Long userId, Pageable pageable);

    FeedbackResponse updateFeedback(Long fid, FeedbackRequest feedbackRequest);

    void deleteFeedback(Long feedbackId);

    void deleteUser(Long userId);

    // AuthResponse adminLogin(LoginRequest loginRequest);
}
