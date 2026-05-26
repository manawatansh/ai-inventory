package com.inventory.service;

import com.inventory.dto.AuthResponseDto;
import com.inventory.dto.LoginRequestDto;
import com.inventory.dto.SignupRequestDto;
import com.inventory.dto.UserDto;
import com.inventory.model.Role;
import com.inventory.model.User;
import com.inventory.repository.UserRepository;
import com.inventory.security.JwtService;
import com.inventory.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Transactional
    public AuthResponseDto signup(SignupRequestDto request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email is already registered");
        }
        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .build();
        userRepository.save(user);
        return buildAuthResponse(new UserPrincipal(user));
    }

    /** Customer login — USER role only */
    public AuthResponseDto loginUser(LoginRequestDto request) {
        UserPrincipal principal = authenticate(request.getEmail(), request.getPassword());
        if (principal.getRole() == Role.ADMIN) {
            throw new IllegalArgumentException("Please use the admin login page at /admin-login");
        }
        return buildAuthResponse(principal);
    }

    /** Admin login — ADMIN role only */
    public AuthResponseDto loginAdmin(LoginRequestDto request) {
        UserPrincipal principal = authenticate(request.getEmail(), request.getPassword());
        if (principal.getRole() != Role.ADMIN) {
            throw new IllegalArgumentException("Access denied. Admin credentials required.");
        }
        return buildAuthResponse(principal);
    }

    private UserPrincipal authenticate(String email, String password) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password));
        return (UserPrincipal) authentication.getPrincipal();
    }

    private AuthResponseDto buildAuthResponse(UserPrincipal principal) {
        return AuthResponseDto.builder()
                .token(jwtService.generateToken(principal))
                .user(UserDto.builder()
                        .id(principal.getId())
                        .fullName(principal.getFullName())
                        .email(principal.getEmail())
                        .role(principal.getRole())
                        .build())
                .build();
    }
}
