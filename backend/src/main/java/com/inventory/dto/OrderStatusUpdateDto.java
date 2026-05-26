package com.inventory.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class OrderStatusUpdateDto {

    @NotBlank(message = "Status is required")
    private String status;
}
