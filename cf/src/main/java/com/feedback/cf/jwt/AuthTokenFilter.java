package com.feedback.cf.jwt;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.feedback.cf.service.impl.MyUserDetailsImpl;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
public class AuthTokenFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private MyUserDetailsImpl userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        log.debug("AuthTokenFilter called for URI: {}", request.getRequestURI());

        try {
            String jwt = parsedJwt(request);
            if (jwt != null && jwtUtils.validateJwtToken(jwt)) {
                String username = jwtUtils.getUsernameFromJWTToken(jwt);
                UserDetails userDetails = userDetailsService.loadUserByUsername(username);
                UsernamePasswordAuthenticationToken usernamePasswordAuthenticationToken = new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities());
                usernamePasswordAuthenticationToken
                        .setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(usernamePasswordAuthenticationToken);
                log.debug("Roles from jwt : {}", userDetails.getAuthorities());
            }

        } catch (Exception e) {
            log.debug("Cannot set user authentication : {}", e.getMessage());
        }

        filterChain.doFilter(request, response);
    }

    // private String parsedJwt(HttpServletRequest request) {
    // String jwt = jwtUtils.getJwtFromCookies(request);
    // log.debug("Authenticaton.java: {}", jwt);
    // return jwt;
    // }

    private String parsedJwt(HttpServletRequest request) {
        String jwtFromCookies = jwtUtils.getJwtFromCookies(request);
        log.debug("Authenticaton.java: {}", jwtFromCookies);
        if (jwtFromCookies != null) {
            return jwtFromCookies;
        }
        String jwtFromHeader = jwtUtils.getJWTFromHeader(request);
        if (jwtFromHeader != null) {
            return jwtFromHeader;
        }
        return null;
    }

}
