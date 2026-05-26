package com.inventory.service;

import com.inventory.dto.BulkInquiryRequestDto;
import com.inventory.dto.BulkInquiryResponseDto;
import com.inventory.exception.ResourceNotFoundException;
import com.inventory.model.BulkInquiry;
import com.inventory.model.User;
import com.inventory.repository.BulkInquiryRepository;
import com.inventory.repository.UserRepository;
import com.inventory.security.SecurityUtils;
import com.inventory.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BulkInquiryService {

    private final BulkInquiryRepository bulkInquiryRepository;
    private final UserRepository userRepository;

    @Transactional
    public BulkInquiryResponseDto createInquiry(BulkInquiryRequestDto request) {
        UserPrincipal principal = SecurityUtils.getCurrentUser();
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        BulkInquiry inquiry = BulkInquiry.builder()
                .companyName(request.getCompanyName())
                .contactPerson(blankToDefault(request.getContactPerson(), user.getFullName()))
                .email(blankToDefault(request.getEmail(), user.getEmail()))
                .phone(request.getPhone())
                .productInterest(request.getProductInterest())
                .estimatedQuantity(request.getEstimatedQuantity())
                .message(request.getMessage())
                .user(user)
                .build();

        return toResponse(bulkInquiryRepository.save(inquiry));
    }

    @Transactional(readOnly = true)
    public List<BulkInquiryResponseDto> getAllInquiries() {
        return bulkInquiryRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::toResponse)
                .toList();
    }

    private String blankToDefault(String value, String fallback) {
        return value != null && !value.isBlank() ? value : fallback;
    }

    private BulkInquiryResponseDto toResponse(BulkInquiry inquiry) {
        return BulkInquiryResponseDto.builder()
                .id(inquiry.getId())
                .company(inquiry.getCompanyName())
                .companyName(inquiry.getCompanyName())
                .contactName(inquiry.getContactPerson())
                .contactPerson(inquiry.getContactPerson())
                .email(inquiry.getEmail())
                .phone(inquiry.getPhone())
                .productInterest(inquiry.getProductInterest())
                .quantity(inquiry.getEstimatedQuantity())
                .estimatedQuantity(inquiry.getEstimatedQuantity())
                .message(inquiry.getMessage())
                .status("pending")
                .createdAt(inquiry.getCreatedAt())
                .build();
    }
}
