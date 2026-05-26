package com.inventory.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BulkInquiryRequestDto {

    @NotBlank(message = "Company name is required")
    @JsonAlias({"company", "companyName"})
    private String companyName;

    @NotBlank(message = "Contact person is required")
    @JsonAlias({"contactName", "contactPerson"})
    private String contactPerson;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone is required")
    private String phone;

    @NotBlank(message = "Product interest is required")
    private String productInterest;

    @NotBlank(message = "Estimated quantity is required")
    @JsonAlias({"quantity", "estimatedQuantity"})
    private String estimatedQuantity;

    private String message;
}
