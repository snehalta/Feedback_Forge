package com.techm.controller;

import com.techm.entity.Feedback;
import com.techm.repository.FeedbackRepository;
import com.techm.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackService feedbackService;

    @Autowired
    private FeedbackRepository feedbackRepository;

    @PostMapping
    public Feedback submitFeedback(@RequestBody Feedback feedback) {
        return feedbackService.submitFeedback(feedback);
    }

    @GetMapping("/user/{userId}")
    public List<Feedback> getFeedbackByUserId(@PathVariable Long userId) {
        return feedbackService.getFeedbackByUserId(userId);
    }

    @GetMapping("/authority/{authorityId}")
    public List<Feedback> getFeedbackByAuthorityId(@PathVariable Long authorityId) {
        return feedbackService.getFeedbackByAuthorityId(authorityId);
    }

    @PostMapping("/forward/{feedbackId}")
    public ResponseEntity<?> forwardFeedback(@PathVariable Long feedbackId) {
        feedbackService.markFeedbackAsForwarded(feedbackId);
        return ResponseEntity.ok("Feedback marked as forwarded");
    }

    @GetMapping
    public List<Feedback> getAllFeedback() {
        return feedbackService.getAllFeedback();
    }

    @GetMapping("/department/{dept}")
    public ResponseEntity<List<Feedback>> getFeedbackByDepartment(@PathVariable String dept) {
        List<Feedback> feedbacks = feedbackRepository.findByCategoryIgnoreCase(dept);
        return ResponseEntity.ok(feedbacks);
    }

    @PutMapping("/{feedbackId}/status")
    public Feedback updateFeedbackStatus(
            @PathVariable Long feedbackId,
            @RequestParam String status
    ) {
        return feedbackService.updateFeedbackStatus(feedbackId, status);
    }

    @PutMapping("/{feedbackId}/resolve")
    public ResponseEntity<Feedback> resolveFeedback(@PathVariable Long feedbackId) {
        Feedback feedback = feedbackRepository.findById(feedbackId).orElseThrow();

        feedback.setStatus(Feedback.FeedbackStatus.RESOLVED); // ✅ use enum directly
        feedback.setResolvedAt(LocalDateTime.now());

        Feedback updated = feedbackRepository.save(feedback);
        return ResponseEntity.ok(updated);
    }
}