package com.techm.controller;

import com.techm.entity.Request;
import com.techm.service.RequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class RequestController {

    @Autowired
    private RequestService requestService;

    @PostMapping
    public Request submitRequest(@RequestBody Request request) {
        return requestService.submitRequest(request);
    }

    @GetMapping("/user/{userId}")
    public List<Request> getRequestsByUserId(@PathVariable Long userId) {
        return requestService.getRequestsByUserId(userId);
    }

    @GetMapping
    public List<Request> getAllRequests() {
        return requestService.getAllRequests();
    }

    @PutMapping("/{requestId}/status")
    public Request updateStatus(@PathVariable Long requestId, @RequestParam String status) {
        return requestService.updateRequestStatus(requestId, status);
    }

    @PutMapping("/{requestId}/forward")
    public Request forwardToAuthority(
            @PathVariable Long requestId,
            @RequestParam Long authorityId
    ) {
        return requestService.forwardToAuthority(requestId, authorityId);
    }
}
