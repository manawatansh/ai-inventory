package com.inventory.controller;

import com.inventory.dto.CustomerResponseDto;
import com.inventory.dto.DashboardStatsDto;
import com.inventory.service.DashboardService;
import com.inventory.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final OrderService orderService;

    /** Dashboard summary stats for the admin panel */
    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDto> getStats() {
        return ResponseEntity.ok(dashboardService.getStats());
    }

    /** Aggregated customer list derived from order history */
    @GetMapping("/customers")
    public ResponseEntity<List<CustomerResponseDto>> getCustomers() {
        return ResponseEntity.ok(orderService.getCustomers());
    }
}
