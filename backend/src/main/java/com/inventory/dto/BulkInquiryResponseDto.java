package com.inventory.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class BulkInquiryResponseDto {

    private Long id;
    /** Angular-friendly aliases */
    private String company;
    private String companyName;
    private String contactName;
    private String contactPerson;
    private String email;
    private String phone;
    private String productInterest;
    private String quantity;
    private String estimatedQuantity;
    private String message;
    private String status;
    private LocalDateTime createdAt;
}
