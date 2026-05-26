package com.inventory.service;

import com.inventory.dto.DashboardStatsDto;
import com.inventory.model.OrderStatus;
import com.inventory.repository.BulkInquiryRepository;
import com.inventory.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final OrderRepository orderRepository;
    private final BulkInquiryRepository bulkInquiryRepository;

    @Transactional(readOnly = true)
    public DashboardStatsDto getStats() {
        return DashboardStatsDto.builder()
                .totalOrders(orderRepository.count())
                .pendingOrders(orderRepository.countByStatus(OrderStatus.PENDING))
                .totalBulkInquiries(bulkInquiryRepository.count())
                .totalCustomers(orderRepository.countDistinctCustomers())
                .build();
    }
}
