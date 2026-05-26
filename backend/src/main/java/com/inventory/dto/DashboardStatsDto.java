package com.inventory.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardStatsDto {

    private long totalOrders;
    private long pendingOrders;
    private long totalBulkInquiries;
    private long totalCustomers;
}
