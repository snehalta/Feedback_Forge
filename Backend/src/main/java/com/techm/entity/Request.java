package com.techm.entity;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "requests")
@JsonIgnoreProperties(ignoreUnknown = true)
public class Request {

    public enum RequestStatus {
        PENDING,
        COMPLETED,
        REJECTED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long requestId;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String category;
    private String description;

    @Enumerated(EnumType.STRING)
    private RequestStatus status;

    @ManyToOne
    @JoinColumn(name = "forwarded_to_authority_id")
    private Authority forwardedTo;

    private LocalDateTime completedAt;

    // —— Constructors —— //
    public Request() {}

    public Request(String category, String description, RequestStatus status, Authority forwardedTo, User user) {
        this.category = category;
        this.description = description;
        this.status = status;
        this.forwardedTo = forwardedTo;
        this.user = user;
    }

    // —— Getters & Setters —— //
    public Long getRequestId() {
        return requestId;
    }

    public void setRequestId(Long requestId) {
        this.requestId = requestId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public RequestStatus getStatus() {
        return status;
    }

    public void setStatus(RequestStatus status) {
        this.status = status;
    }

    public Authority getForwardedTo() {
        return forwardedTo;
    }

    public void setForwardedTo(Authority forwardedTo) {
        this.forwardedTo = forwardedTo;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }
}