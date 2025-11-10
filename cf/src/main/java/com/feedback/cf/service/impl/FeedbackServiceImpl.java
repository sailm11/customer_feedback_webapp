package com.feedback.cf.service.impl;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.feedback.cf.exception.ResourceNotFoundException;
import com.feedback.cf.model.Feedback;
import com.feedback.cf.model.User;
import com.feedback.cf.repository.FeedbackRepository;
import com.feedback.cf.repository.UserRepository;
import com.feedback.cf.request.FeedbackRequest;
import com.feedback.cf.response.FeedbackResponse;
import com.feedback.cf.service.FeedbackService;
import com.feedback.cf.util.AuthUtil;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepo;
    @Autowired
    private UserRepository userRepo;

    @Autowired
    private AuthUtil authUtil;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public FeedbackResponse createFeedback(FeedbackRequest req) {
        String email = authUtil.loggedInEmail();
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User-Email", "email", email));

        Feedback feedback = new Feedback();

        feedback.setContent(req.getContent());
        feedback.setRating(req.getRating());
        feedback.setTitle(req.getTitle());
        feedback.setUser(user);

        feedbackRepo.save(feedback);

        return modelMapper.map(feedback, FeedbackResponse.class);
    }

    @Override
    public Page<FeedbackResponse> getUserFeedbacks(Pageable pageable) {
        String email = authUtil.loggedInEmail();
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User-Email", "email", email));
        Page<Feedback> feedbacks = feedbackRepo.findByUserId(user.getId(), pageable);
        return feedbacks.map(this::mapToResponse);

    }

    @Override
    public Page<FeedbackResponse> getAllFeedbacks(Pageable pageable) {
        return feedbackRepo.findAll(pageable)
                .map(this::mapToResponse);
    }

    @Override
    public FeedbackResponse updateFeedback(Long id, FeedbackRequest req) {
        String email = authUtil.loggedInEmail();
        User currentUser = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("user-email", "Email", email));

        Feedback feedback = feedbackRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));

        if (!feedback.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Access denied: You cannot update this feedback");
        }
        Feedback feedback2 = new Feedback();
        feedback2.setId(feedback.getId());
        feedback2.setContent(req.getContent());
        feedback2.setTitle(req.getTitle());
        // feedback2.setCreatedAt(feedback.getCreatedAt());
        feedback2.setRating(req.getRating());
        feedback2.setUser(feedback.getUser());

        // modelMapper.map(req, feedback2);
        feedbackRepo.save(feedback2);

        return modelMapper.map(feedback2, FeedbackResponse.class);
        // return mapToResponse(feedback2);
    }

    @Override
    public void deleteFeedback(Long id) {
        String email = authUtil.loggedInEmail();
        User currentUser = userRepo.findByEmail(email).orElseThrow();

        Feedback feedback = feedbackRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));

        if (!feedback.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Access denied: You cannot delete this feedback");
        }

        feedbackRepo.delete(feedback);
    }

    private FeedbackResponse mapToResponse(Feedback feedback) {
        FeedbackResponse response = modelMapper.map(feedback, FeedbackResponse.class);
        // Add computed fields manually (like username and email)
        response.setUserName(feedback.getUser().getUsername());
        // response.setEmail(feedback.getUser().getEmail());
        return response;
    }
}