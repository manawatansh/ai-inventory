package com.inventory.repository;

import com.inventory.model.BulkInquiry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BulkInquiryRepository extends JpaRepository<BulkInquiry, Long> {

    List<BulkInquiry> findAllByOrderByCreatedAtDesc();
}
