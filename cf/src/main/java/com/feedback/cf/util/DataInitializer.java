package com.feedback.cf.util;

import java.util.Set;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.feedback.cf.model.Role;
import com.feedback.cf.model.User;
import com.feedback.cf.model.UserRole;
import com.feedback.cf.repository.RoleRepository;
import com.feedback.cf.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.existsByUsername("admin")) {
            return;
        }

        Role adminRole = roleRepository.findByRoleName(UserRole.ROLE_ADMIN)
                .orElseGet(() -> roleRepository.save(new Role(UserRole.ROLE_ADMIN)));

        User admin = new User("admin", "admin@gmail.com", passwordEncoder.encode("admin@123"));
        admin.setRoles(Set.of(adminRole));
        userRepository.save(admin);

        System.out.println("Default Admin created: username=admin, password=admin@123");
    }
}
