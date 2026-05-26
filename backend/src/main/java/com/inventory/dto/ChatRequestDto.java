package com.inventory.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class ChatRequestDto {

    @NotBlank(message = "Message is required")
    private String message;

    /** Optional session id for conversation continuity */
    private String sessionId;

    /** Product id when user asks from a product detail page */
    private String contextProductId;

    /** Full catalog from Angular — used to build AI prompts with real product data */
    private List<ProductSummaryDto> products;
}
