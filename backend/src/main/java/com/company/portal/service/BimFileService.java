package com.company.portal.service;

import com.company.portal.dto.BimFileResponse;
import com.company.portal.dto.FileUploadResponse;
import com.company.portal.dto.StoredFileResource;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.Authentication;
import org.springframework.web.multipart.MultipartFile;

public interface BimFileService {

    FileUploadResponse upload(MultipartFile file, Authentication authentication);

    List<BimFileResponse> list();

    BimFileResponse getMetadata(UUID id);

    StoredFileResource load(UUID id);

    void delete(UUID id);
}
