package com.techm.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // CSRF disabled for non-browser clients
            .cors(Customizer.withDefaults()) // Uses @CrossOrigin or WebMvcConfigurer
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/**").permitAll() // Open all /api endpoints
                .anyRequest().permitAll() // Optional: loosen restrictions globally
            )
            .formLogin(form -> form.disable()) // Disable default login page
            .httpBasic(Customizer.withDefaults()); // Enable basic auth if needed
        return http.build();
    }
}