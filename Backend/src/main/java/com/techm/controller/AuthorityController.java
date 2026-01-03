package com.techm.controller;

import com.techm.entity.Authority;
import com.techm.service.AuthorityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/authorities")
@CrossOrigin(origins = "*")
public class AuthorityController {

    @Autowired
    private AuthorityService authorityService;

    @PostMapping
    public Authority createAuthority(@RequestBody Authority authority) {
        return authorityService.createAuthority(authority);
    }

    @GetMapping
    public List<Authority> getAllAuthorities() {
        return authorityService.getAllAuthorities();
    }

    @GetMapping("/department/{dept}")
    public Authority getByDepartment(@PathVariable String dept) {
        return authorityService.getByDepartment(dept)
            .orElseThrow(() -> new RuntimeException("No authority found for department: " + dept));
    }
}