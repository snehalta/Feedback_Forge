package com.techm.service;


import com.techm.entity.Authority;

import java.util.List;
import java.util.Optional;

public interface AuthorityService {
    Authority createAuthority(Authority authority);
    List<Authority> getAllAuthorities();
    Optional<Authority> getByDepartment(String department);}

