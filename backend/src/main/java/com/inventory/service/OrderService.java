package com.inventory.service;

import com.inventory.dto.CustomerResponseDto;
import com.inventory.dto.OrderRequestDto;
import com.inventory.dto.OrderResponseDto;
import com.inventory.exception.ResourceNotFoundException;
import com.inventory.model.Order;
import com.inventory.model.OrderStatus;
import com.inventory.model.User;
import com.inventory.repository.OrderRepository;
import com.inventory.repository.UserRepository;
import com.inventory.security.SecurityUtils;
import com.inventory.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    @Transactional
    public OrderResponseDto createOrder(OrderRequestDto request) {
        UserPrincipal principal = SecurityUtils.getCurrentUser();
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Order order = Order.builder()
                .customerName(blankToDefault(request.getCustomerName(), user.getFullName()))
                .email(blankToDefault(request.getEmail(), user.getEmail()))
                .phone(request.getPhone())
                .productName(request.getProductName())
                .productId(request.getProductId())
                .quantity(request.getQuantity())
                .message(request.getMessage())
                .status(OrderStatus.PENDING)
                .user(user)
                .build();

        return toResponse(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponseDto> getAllOrders() {
        return orderRepository.findAll().stream()
                .sorted(Comparator.comparing(Order::getCreatedAt).reversed())
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<OrderResponseDto> getPendingOrders() {
        return orderRepository.findByStatusOrderByCreatedAtDesc(OrderStatus.PENDING).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public OrderResponseDto updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
        order.setStatus(OrderStatus.valueOf(status.trim().toUpperCase()));
        return toResponse(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<CustomerResponseDto> getCustomers() {
        Map<String, CustomerResponseDto> customers = new LinkedHashMap<>();
        for (Order order : orderRepository.findAll()) {
            customers.compute(order.getEmail(), (email, existing) -> {
                if (existing == null) {
                    return CustomerResponseDto.builder()
                            .id("C" + String.format("%03d", customers.size() + 1))
                            .name(order.getCustomerName())
                            .email(order.getEmail())
                            .phone(order.getPhone())
                            .totalOrders(1)
                            .lastOrderDate(order.getCreatedAt())
                            .build();
                }
                existing.setTotalOrders(existing.getTotalOrders() + 1);
                if (order.getCreatedAt().isAfter(existing.getLastOrderDate())) {
                    existing.setLastOrderDate(order.getCreatedAt());
                    existing.setName(order.getCustomerName());
                    existing.setPhone(order.getPhone());
                }
                return existing;
            });
        }
        return new ArrayList<>(customers.values());
    }

    private String blankToDefault(String value, String fallback) {
        return value != null && !value.isBlank() ? value : fallback;
    }

    private OrderResponseDto toResponse(Order order) {
        return OrderResponseDto.builder()
                .id(order.getId())
                .name(order.getCustomerName())
                .customerName(order.getCustomerName())
                .email(order.getEmail())
                .phone(order.getPhone())
                .productName(order.getProductName())
                .productId(order.getProductId())
                .quantity(order.getQuantity())
                .message(order.getMessage())
                .status(order.getStatus().name().toLowerCase())
                .createdAt(order.getCreatedAt())
                .build();
    }
}
