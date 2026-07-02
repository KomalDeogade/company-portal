package com.company.portal.service.impl;

import com.company.portal.config.StorageProperties;
import com.company.portal.constants.FileConstants;
import com.company.portal.dto.BimFileResponse;
import com.company.portal.dto.FileUploadResponse;
import com.company.portal.dto.StoredFileResource;
import com.company.portal.dto.StoredModelFile;
import com.company.portal.entity.BimFileEntity;
import com.company.portal.exception.FileStorageException;
import com.company.portal.exception.InvalidFileException;
import com.company.portal.exception.ResourceNotFoundException;
import com.company.portal.mapper.BimFileMapper;
import com.company.portal.repository.BimFileRepository;
import com.company.portal.service.BimFileService;
import com.company.portal.storage.ModelStorageService;
import com.company.portal.util.FileNameUtils;
import com.company.portal.util.JwtUtils;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class BimFileServiceImpl implements BimFileService {

    private final BimFileRepository bimFileRepository;
    private final BimFileMapper bimFileMapper;
    private final StorageProperties storageProperties;
    private final ModelStorageService modelStorageService;

    public BimFileServiceImpl(
            BimFileRepository bimFileRepository,
            BimFileMapper bimFileMapper,
            StorageProperties storageProperties,
            ModelStorageService modelStorageService
    ) {
        this.bimFileRepository = bimFileRepository;
        this.bimFileMapper = bimFileMapper;
        this.storageProperties = storageProperties;
        this.modelStorageService = modelStorageService;
    }

    @Override
    @Transactional
    public FileUploadResponse upload(MultipartFile file, Authentication authentication) {
        validate(file);

        String originalFilename = FileNameUtils.cleanOriginalFilename(file.getOriginalFilename());
        String extension = FileNameUtils.extensionOf(originalFilename);
        validateIfcHeader(file);
        StoredModelFile storedModelFile = modelStorageService.store(file, extension);

        try {
            BimFileEntity entity = new BimFileEntity();
            entity.setOriginalFilename(originalFilename);
            entity.setStorageFilename(storedModelFile.storageKey());
            entity.setContentType(resolveContentType(file));
            entity.setSizeBytes(storedModelFile.sizeBytes());
            entity.setChecksumSha256(storedModelFile.checksumSha256());
            entity.setUploadedBy(JwtUtils.username(JwtUtils.jwt(authentication)));

            BimFileEntity saved = bimFileRepository.save(entity);
            return new FileUploadResponse("IFC file uploaded successfully.", bimFileMapper.toResponse(saved));
        } catch (RuntimeException ex) {
            modelStorageService.delete(storedModelFile.storageKey());
            throw ex;
        }
    }

    @Override
    @Transactional(readOnly = true)
    public List<BimFileResponse> list() {
        return bimFileRepository.findAllByOrderByUploadedAtDesc().stream()
                .map(bimFileMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BimFileResponse getMetadata(UUID id) {
        return bimFileMapper.toResponse(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public StoredFileResource load(UUID id) {
        BimFileEntity entity = findEntity(id);
        return modelStorageService.load(
                entity.getStorageFilename(),
                entity.getOriginalFilename(),
                entity.getContentType(),
                entity.getSizeBytes()
        );
    }

    @Override
    @Transactional
    public void delete(UUID id) {
        BimFileEntity entity = findEntity(id);
        bimFileRepository.delete(entity);
        modelStorageService.delete(entity.getStorageFilename());
    }

    private BimFileEntity findEntity(UUID id) {
        return bimFileRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("BIM file not found."));
    }

    private void validate(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("An IFC file is required.");
        }

        if (file.getSize() > storageProperties.getMaxFileSizeBytes()) {
            throw new InvalidFileException("IFC file exceeds the configured maximum size.");
        }

        String extension = FileNameUtils.extensionOf(file.getOriginalFilename());
        if (!storageProperties.getAllowedExtension().equalsIgnoreCase(extension)) {
            throw new InvalidFileException("Only .ifc files are allowed.");
        }

        String contentType = resolveContentType(file).toLowerCase(Locale.ROOT);
        if (!FileConstants.IFC_CONTENT_TYPES.contains(contentType)) {
            throw new InvalidFileException("Unsupported IFC content type: " + contentType);
        }
    }

    private void validateIfcHeader(MultipartFile file) {
        byte[] header = new byte[128];
        try (InputStream inputStream = file.getInputStream()) {
            int bytesRead = inputStream.read(header);
            String headerText = new String(header, 0, Math.max(bytesRead, 0)).stripLeading();
            if (!headerText.startsWith("ISO-10303-21")) {
                throw new InvalidFileException("The uploaded file is not a valid IFC STEP file.");
            }
        } catch (IOException ex) {
            throw new FileStorageException("Unable to validate IFC file.", ex);
        }
    }

    private String resolveContentType(MultipartFile file) {
        String contentType = file.getContentType();
        return contentType == null || contentType.isBlank() ? "application/octet-stream" : contentType;
    }
}
