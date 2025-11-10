package com.feedback.cf.service.impl;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.stereotype.Service;

import com.feedback.cf.jwt.JwtUtils;
import com.feedback.cf.model.Feedback;
import com.feedback.cf.model.User;
import com.feedback.cf.repository.FeedbackRepository;
import com.feedback.cf.repository.UserRepository;
import com.feedback.cf.request.FeedbackRequest;
import com.feedback.cf.response.FeedbackResponse;
import com.feedback.cf.response.UserSummaryResponse;
import com.feedback.cf.service.AdminService;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private FeedbackRepository feedbackRepo;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private JwtUtils jwtUtils;

    @Override
    public Page<UserSummaryResponse> getAllUsers(Pageable pageable) {
        Page<User> users = userRepo.findAll(pageable);
        return users.map(user -> UserSummaryResponse.builder()
                .userId(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .feedbackCount(user.getFeedbacks().size())
                .build());
    }

    @Override
    public Page<FeedbackResponse> getAllFeedbacks(Pageable pageable) {
        return feedbackRepo.findAll(pageable)
                .map(fb -> modelMapper.map(fb, FeedbackResponse.class));
    }

    @Override
    public Page<FeedbackResponse> getFeedbacksByUser(Long userId, Pageable pageable) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return feedbackRepo.findByUserId(user.getId(), pageable)
                .map(fb -> modelMapper.map(fb, FeedbackResponse.class));
    }

    @Override
    public FeedbackResponse updateFeedback(Long feedbackId, FeedbackRequest req) {
        Feedback feedback = feedbackRepo.findById(feedbackId)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));

        feedback.setTitle(req.getTitle());
        feedback.setContent(req.getContent());
        feedback.setRating(req.getRating());
        feedbackRepo.save(feedback);

        return modelMapper.map(feedback, FeedbackResponse.class);
    }

    @Override
    public void deleteFeedback(Long feedbackId) {
        if (!feedbackRepo.existsById(feedbackId)) {
            throw new RuntimeException("Feedback not found");
        }
        feedbackRepo.deleteById(feedbackId);
    }

    @Override
    public void deleteUser(Long userId) {
        if (!userRepo.existsById(userId)) {
            throw new RuntimeException("User not found");
        }
        userRepo.deleteById(userId);
    }

}
