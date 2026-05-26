package com.inventory.dto;

import com.inventory.model.OrderStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class OrderResponseDto {

    private Long id;
    /** Angular expects "name" */
    private String name;
    private String customerName;
    private String email;
    private String phone;
    private String productName;
    private String productId;
    private Integer quantity;
    private String message;
    /** Lowercase for Angular compatibility */
    private String status;
    private LocalDateTime createdAt;
}
