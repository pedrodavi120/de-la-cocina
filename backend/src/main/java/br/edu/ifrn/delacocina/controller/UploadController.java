package br.edu.ifrn.delacocina.controller;

import br.edu.ifrn.delacocina.dto.UploadResponseDTO;
import br.edu.ifrn.delacocina.dto.UploadResponseDTO.UploadedFileDTO;
import br.edu.ifrn.delacocina.service.FileStorageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@Tag(name = "Uploads", description = "Carga segura de imágenes (JPEG, PNG, WebP, GIF)")
public class UploadController {

    private final FileStorageService fileStorageService;

    public UploadController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping(value = {"/api/v1/uploads", "/upload"}, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Sube hasta 10 imágenes validadas por MIME y magic bytes")
    public ResponseEntity<UploadResponseDTO> upload(@RequestParam("images") List<MultipartFile> images) {
        List<UploadedFileDTO> files = fileStorageService.storeImages(images);
        return ResponseEntity.ok(new UploadResponseDTO("Upload realizado con éxito!", files));
    }
}
