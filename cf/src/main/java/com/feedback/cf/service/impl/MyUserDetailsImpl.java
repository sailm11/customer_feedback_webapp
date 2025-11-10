package com.feedback.cf.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.feedback.cf.exception.ResourceNotFoundException;
import com.feedback.cf.model.User;
import com.feedback.cf.repository.UserRepository;
import com.feedback.cf.service.MyUserService;

@Service
public class MyUserDetailsImpl implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "User", username));

        return MyUserService.build(user);

    }

}
