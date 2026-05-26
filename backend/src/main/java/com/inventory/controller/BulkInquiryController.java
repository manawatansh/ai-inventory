package com.inventory.controller;

import com.inventory.dto.BulkInquiryRequestDto;
import com.inventory.dto.BulkInquiryResponseDto;
import com.inventory.service.BulkInquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bulk-inquiries")
@RequiredArgsConstructor
public class BulkInquiryController {

    private final BulkInquiryService bulkInquiryService;

    /** Save a bulk order inquiry from the Angular frontend */
    @PostMapping
    public ResponseEntity<BulkInquiryResponseDto> createInquiry(
            @Valid @RequestBody BulkInquiryRequestDto request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(bulkInquiryService.createInquiry(request));
    }

    /** Fetch all bulk inquiries for the admin dashboard */
    @GetMapping
    public ResponseEntity<List<BulkInquiryResponseDto>> getAllInquiries() {
        return ResponseEntity.ok(bulkInquiryService.getAllInquiries());
    }
}
