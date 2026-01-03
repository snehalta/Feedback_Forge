package com.techm.service;


import com.techm.entity.Authority;
import com.techm.entity.Feedback;
import com.techm.entity.Feedback.FeedbackStatus;
import com.techm.repository.AuthorityRepository;
import com.techm.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @Autowired
    private AuthorityRepository authorityRepository;

    @Override
    public Feedback submitFeedback(Feedback feedback) {
        return feedbackRepository.save(feedback);
    }

    @Override
    public List<Feedback> getFeedbackByUserId(Long userId) {
        return feedbackRepository.findByUser_UserId(userId);
    }

    @Override
    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }

    
    public List<Feedback> getFeedbackByAuthorityId(Long authorityId) {
        return feedbackRepository.findByForwardedToAuthorityId(authorityId);
    }
    
    @Override
    public void markFeedbackAsForwarded(Long feedbackId) {
        Feedback feedback = feedbackRepository.findById(feedbackId)
            .orElseThrow(() -> new RuntimeException("Feedback not found"));

        String category = feedback.getCategory().toUpperCase(); // e.g. "GYM"
        Authority authority = authorityRepository.findByDepartment(category)
            .orElseThrow(() -> new RuntimeException("No authority found for category: " + category));

        feedback.setForwardedToAuthorityId(authority.getAuthorityId());
        feedback.setStatus(Feedback.FeedbackStatus.IN_PROGRESS);
        feedbackRepository.save(feedback);
    }
    
    @Override
    public void forwardToAuthority(Long feedbackId, Long authorityId) {
        Optional<Feedback> optional = feedbackRepository.findById(feedbackId);
        if (optional.isEmpty()) throw new RuntimeException("Feedback not found");

        Feedback feedback = optional.get();
        feedback.setForwardedToAuthorityId(authorityId); // or however you're tracking forwarding
        feedback.setStatus(Feedback.FeedbackStatus.IN_PROGRESS); // optional status update
        feedbackRepository.save(feedback);
    }
    
    @Override
    public Feedback updateFeedbackStatus(Long feedbackId, String status) {
        Optional<Feedback> feedbackOpt = feedbackRepository.findById(feedbackId);
        if (feedbackOpt.isPresent()) {
            Feedback feedback = feedbackOpt.get();
            feedback.setStatus(FeedbackStatus.valueOf(status.toUpperCase()));
            return feedbackRepository.save(feedback);
        }
        return null;
    }
}
