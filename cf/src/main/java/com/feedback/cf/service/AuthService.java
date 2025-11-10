package com.feedback.cf.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.feedback.cf.jwt.JwtUtils;
import com.feedback.cf.model.Role;
import com.feedback.cf.model.User;
import com.feedback.cf.model.UserRole;
import com.feedback.cf.repository.RoleRepository;
import com.feedback.cf.repository.UserRepository;
import com.feedback.cf.request.LoginRequest;
import com.feedback.cf.request.SignUpRequest;
import com.feedback.cf.response.MessageResponse;
import com.feedback.cf.response.UserInfoResponse;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RoleRepository roleRepository;
    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    public MessageResponse registerUser(SignUpRequest signupRequest) {

        // Check for duplicate username
        if (userRepository.existsByUsername(signupRequest.getUsername())) {
            return new MessageResponse("Error: Username is already taken!");
        }

        // Check for duplicate email
        if (userRepository.existsByEmail(signupRequest.getEmail())) {
            return new MessageResponse("Error: Email is already registered!");
        }

        // Create new User object
        User user = new User(
                signupRequest.getUsername(),
                signupRequest.getEmail(),
                encoder.encode(signupRequest.getPassword()));

        // Find or create default ROLE_USER
        Role userRole = roleRepository.findByRoleName(UserRole.ROLE_USER)
                .orElseGet(() -> roleRepository.save(new Role(null, UserRole.ROLE_USER)));

        user.setRoles(Set.of(userRole));

        // Save user
        userRepository.save(user);

        return new MessageResponse("User registered successfully!");
    }

    public ResponseEntity<?> login(LoginRequest req) {
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(req.getUsername(), req.getPassword()));
        } catch (Exception e) {
            Map<String, Object> map = new HashMap<>();
            map.put("meesage", "Bad credentials" + e.getMessage());
            map.put("status", false);

            return new ResponseEntity<>(map, HttpStatus.NOT_FOUND);
        }

        SecurityContextHolder.getContext().setAuthentication(authentication);
        MyUserService userDetails = (MyUserService) authentication.getPrincipal();
        ResponseCookie jwtToken = jwtUtils.generateJwtCookie(userDetails);
        List<String> roles = userDetails.getAuthorities().stream().map(item -> item.getAuthority()).toList();

        UserInfoResponse loginResponse = new UserInfoResponse(userDetails.getId(),
                userDetails.getUsername(),
                roles);
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, jwtToken.toString()).body(loginResponse);

    }

}
