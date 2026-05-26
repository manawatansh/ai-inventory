package com.inventory.dto;

import lombok.Data;

import java.util.List;

/** Compact product data for AI recommendation prompts */
@Data
public class ProductSummaryDto {
    private String id;
    private String name;
    private String brand;
    private String category;
    private String categorySlug;
    private Double price;
    private Double rating;
    private String description;
    private List<String> features;
    private List<String> aiBadges;
    private String camera;
    private String battery;
    private String processor;
    private String display;
    private String ram;
    private String storage;
    private String gpu;
}
