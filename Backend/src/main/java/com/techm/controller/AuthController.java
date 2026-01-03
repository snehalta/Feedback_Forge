package com.techm.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.techm.entity.Authority;
import com.techm.entity.User;
import com.techm.entity.User.UserType;
import com.techm.repository.AuthorityRepository;
import com.techm.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AuthorityRepository authorityRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String username = body.get("userName");
        String email = body.get("email");
        String password = body.get("password");
        String userTypeStr = body.get("userType");

        if (userRepository.existsByUserName(username)) {
            return ResponseEntity.badRequest().body("Username already exists");
        }

        User user = new User();
        user.setUserName(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setUserType(User.UserType.valueOf(userTypeStr));

        if (user.getUserType() == User.UserType.AUTHORITY) {
            Authority authority = new Authority();
            authority.setEmail(email);
            authority.setAuthorityName(username);
            authority = authorityRepository.save(authority);
            user.setAuthority(authority);
        }

        userRepository.save(user);
        return ResponseEntity.ok("User registered");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");

        Optional<User> userOpt = userRepository.findByUserName(username);
        if (userOpt.isEmpty() || !passwordEncoder.matches(password, userOpt.get().getPassword())) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        User user = userOpt.get();

        Map<String, Object> response = new HashMap<>();
        response.put("userId", user.getUserId());
        response.put("userType", user.getUserType().name());
        response.put("userName", user.getUserName());

        // ✔ Include department for AUTHORITY users
        if (user.getUserType() == UserType.AUTHORITY) {
            Authority authority = user.getAuthority(); // must not be null
            if (authority != null && authority.getDepartment() != null && !authority.getDepartment().isBlank()) {
                response.put("department", authority.getDepartment());
            } else {
                System.out.println("Authority object or department is null for user: " + username);
            }
        }

        System.out.println("Login response payload: " + response); // 🧪 debug output

        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/me")
    public ResponseEntity<?> getLoggedInUser() {
        return ResponseEntity.ok("You are not using Spring Security, so this endpoint is just a placeholder.");
    }
}