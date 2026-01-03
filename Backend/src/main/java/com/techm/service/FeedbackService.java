package com.techm.service;

import com.techm.entity.Feedback;

import java.util.List;

public interface FeedbackService {
    Feedback submitFeedback(Feedback feedback);
    List<Feedback> getFeedbackByUserId(Long userId);
    List<Feedback> getAllFeedback();
    Feedback updateFeedbackStatus(Long feedbackId, String status);
    List<Feedback> getFeedbackByAuthorityId(Long authorityId);
    public void forwardToAuthority(Long feedbackId, Long authorityId);
    void markFeedbackAsForwarded(Long feedbackId);
}
