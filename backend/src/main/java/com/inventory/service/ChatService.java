package com.inventory.service;

import com.inventory.dto.ChatRequestDto;
import com.inventory.dto.ChatResponseDto;
import com.inventory.dto.ProductSummaryDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final OpenRouterService openRouterService;

    public ChatResponseDto chat(ChatRequestDto request) {
        String sessionId = request.getSessionId() != null && !request.getSessionId().isBlank()
                ? request.getSessionId()
                : UUID.randomUUID().toString();

        String systemMessage = buildSystemMessage(request);
        String userMessage = request.getMessage().trim();
        String reply = openRouterService.generateReply(systemMessage, userMessage);

        return ChatResponseDto.builder()
                .sessionId(sessionId)
                .aiEnabled(true)
                .reply(reply)
                .build();
    }

    private String buildSystemMessage(ChatRequestDto request) {
        StringBuilder sb = new StringBuilder();
        sb.append("""
                You are an AI electronics recommendation assistant for SmartPick AI, a premium electronics platform.
                Help customers choose smartphones, laptops, tablets, and accessories using ONLY the product catalog below.
                
                Rules:
                - Only recommend products from the catalog. Do not invent products or specifications.
                - Compare using real specs: camera, battery, processor, RAM, storage, display, features, and price.
                - When users mention ₹ or lakhs (1 lakh ≈ ₹100,000), prices in the catalog are USD — convert thoughtfully.
                - Be concise, professional, and helpful. Use bullet points for comparisons.
                - Name specific products and key specs in recommendations.
                - For bulk or enterprise orders, mention the Bulk Inquiry section on the website.
                
                """);

        sb.append("=== PRODUCT CATALOG ===\n");
        List<ProductSummaryDto> products = request.getProducts();
        if (products == null || products.isEmpty()) {
            sb.append("(No product data provided)\n");
        } else {
            sb.append(formatCatalog(products));
        }

        if (request.getContextProductId() != null && !request.getContextProductId().isBlank() && products != null) {
            products.stream()
                    .filter(p -> request.getContextProductId().equals(p.getId()))
                    .findFirst()
                    .ifPresent(p -> sb.append("\n=== CURRENT PRODUCT (user is viewing) ===\n")
                            .append(formatProduct(p))
                            .append("\n"));
        }

        return sb.toString();
    }

    private String formatCatalog(List<ProductSummaryDto> products) {
        return products.stream()
                .map(this::formatProduct)
                .collect(Collectors.joining("\n---\n"));
    }

    private String formatProduct(ProductSummaryDto p) {
        StringBuilder sb = new StringBuilder();
        sb.append("Name: ").append(p.getName());
        if (p.getBrand() != null) sb.append(" | Brand: ").append(p.getBrand());
        sb.append(" | Category: ").append(p.getCategory());
        if (p.getPrice() != null) sb.append(" | Price: $").append(p.getPrice());
        if (p.getRating() != null) sb.append(" | Rating: ").append(p.getRating());
        if (p.getAiBadges() != null && !p.getAiBadges().isEmpty()) {
            sb.append(" | AI Badges: ").append(String.join(", ", p.getAiBadges()));
        }
        sb.append("\nDescription: ").append(nullToEmpty(p.getDescription()));
        if (p.getFeatures() != null && !p.getFeatures().isEmpty()) {
            sb.append("\nFeatures: ").append(String.join("; ", p.getFeatures()));
        }
        sb.append("\nSpecs: ");
        sb.append("Camera=").append(nullToEmpty(p.getCamera()));
        sb.append("; Battery=").append(nullToEmpty(p.getBattery()));
        sb.append("; Processor=").append(nullToEmpty(p.getProcessor()));
        sb.append("; Display=").append(nullToEmpty(p.getDisplay()));
        if (p.getRam() != null) sb.append("; RAM=").append(p.getRam());
        if (p.getStorage() != null) sb.append("; Storage=").append(p.getStorage());
        if (p.getGpu() != null) sb.append("; GPU=").append(p.getGpu());
        sb.append(" | ID=").append(p.getId());
        return sb.toString();
    }

    private String nullToEmpty(String value) {
        return value != null ? value : "N/A";
    }
}
