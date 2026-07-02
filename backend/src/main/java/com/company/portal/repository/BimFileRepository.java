package com.company.portal.repository;

import com.company.portal.entity.BimFileEntity;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BimFileRepository extends JpaRepository<BimFileEntity, UUID> {

    List<BimFileEntity> findAllByOrderByUploadedAtDesc();
}
