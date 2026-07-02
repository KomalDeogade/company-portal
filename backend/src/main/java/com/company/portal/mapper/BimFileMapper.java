package com.company.portal.mapper;

import com.company.portal.constants.ApiPaths;
import com.company.portal.dto.BimFileResponse;
import com.company.portal.entity.BimFileEntity;
import org.springframework.stereotype.Component;

@Component
public class BimFileMapper {

    public BimFileResponse toResponse(BimFileEntity entity) {
        return new BimFileResponse(
                entity.getId(),
                entity.getOriginalFilename(),
                entity.getContentType(),
                entity.getSizeBytes(),
                entity.getChecksumSha256(),
                entity.getUploadedBy(),
                entity.getUploadedAt(),
                ApiPaths.MODELS + "/" + entity.getId() + "/download"
        );
    }
}
