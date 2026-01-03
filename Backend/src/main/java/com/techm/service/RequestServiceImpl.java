package com.techm.service;


import com.techm.entity.Authority;
import com.techm.entity.Request;
import com.techm.entity.Request.RequestStatus;
import com.techm.repository.RequestRepository;
import com.techm.repository.AuthorityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class RequestServiceImpl implements RequestService {

    @Autowired
    private RequestRepository requestRepository;

    @Autowired
    private AuthorityRepository authorityRepository;

    @Override
    public Request submitRequest(Request request) {
        return requestRepository.save(request);
    }

    @Override
    public List<Request> getRequestsByUserId(Long userId) {
        return requestRepository.findByUser_UserId(userId);
    }

    @Override
    public List<Request> getAllRequests() {
        return requestRepository.findAll();
    }

    public Request updateRequestStatus(Long requestId, String status) {
        Request request = requestRepository.findById(requestId)
            .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus(Request.RequestStatus.valueOf(status));
        
        // ✅ Add this block:
        if ("COMPLETED".equals(status)) {
            request.setCompletedAt(LocalDateTime.now());
        }

        return requestRepository.save(request);
    }

    @Override
    public Request forwardToAuthority(Long requestId, Long authorityId) {
        Optional<Request> req = requestRepository.findById(requestId);
        Optional<Authority> authority = authorityRepository.findById(authorityId);

        if (req.isPresent() && authority.isPresent()) {
            Request request = req.get();
            request.setForwardedTo(authority.get());
            request.setStatus(RequestStatus.PENDING);
            return requestRepository.save(request);
        }

        return null;
    }


}
