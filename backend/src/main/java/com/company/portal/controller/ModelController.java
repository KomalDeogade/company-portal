package com.company.portal.controller;

import com.company.portal.constants.ApiPaths;
import com.company.portal.dto.BimFileResponse;
import com.company.portal.dto.FileUploadResponse;
import com.company.portal.dto.StoredFileResource;
import com.company.portal.service.BimFileService;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import java.util.UUID;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@Validated
@RestController
@RequestMapping(ApiPaths.MODELS)
public class ModelController {

    private final BimFileService bimFileService;

    public ModelController(BimFileService bimFileService) {
        this.bimFileService = bimFileService;
    }

    @PostMapping(path = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'EMPLOYEE')")
    public FileUploadResponse upload(
            @RequestPart("file") @NotNull MultipartFile file,
            Authentication authentication
    ) {
        return bimFileService.upload(file, authentication);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'EMPLOYEE')")
    public List<BimFileResponse> list() {
        return bimFileService.list();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'EMPLOYEE')")
    public BimFileResponse metadata(@PathVariable UUID id) {
        return bimFileService.getMetadata(id);
    }

    @GetMapping("/{id}/download")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'EMPLOYEE')")
    public ResponseEntity<?> download(@PathVariable UUID id) {
        StoredFileResource storedFile = bimFileService.load(id);
        ContentDisposition disposition = ContentDisposition.attachment()
                .filename(storedFile.originalFilename())
                .build();

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(storedFile.contentType()))
                .contentLength(storedFile.sizeBytes())
                .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
                .body(storedFile.resource());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('MANAGER')")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        bimFileService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
