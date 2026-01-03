
package com.techm.service;
import com.techm.entity.Request;

import java.util.List;

public interface RequestService {
    Request submitRequest(Request request);
    List<Request> getRequestsByUserId(Long userId);
    List<Request> getAllRequests();
    Request updateRequestStatus(Long requestId, String status);
    Request forwardToAuthority(Long requestId, Long authorityId);
}