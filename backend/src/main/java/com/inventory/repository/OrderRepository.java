package com.inventory.repository;

import com.inventory.model.Order;
import com.inventory.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByStatusOrderByCreatedAtDesc(OrderStatus status);

    long countByStatus(OrderStatus status);

    /** Count distinct customers by email */
    @Query("SELECT COUNT(DISTINCT o.email) FROM Order o")
    long countDistinctCustomers();
}
