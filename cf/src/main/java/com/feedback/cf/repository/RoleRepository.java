package com.feedback.cf.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.feedback.cf.model.Role;
import com.feedback.cf.model.UserRole;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByRoleName(UserRole roleUser);

    // Optional<Role> findByRoleName(String string);

}
