package com.inventory.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class CustomerResponseDto {

    private String id;
    private String name;
    private String email;
    private String phone;
    private long totalOrders;
    private LocalDateTime lastOrderDate;
}
