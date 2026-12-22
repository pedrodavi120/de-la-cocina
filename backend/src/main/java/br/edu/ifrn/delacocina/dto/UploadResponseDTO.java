package br.edu.ifrn.delacocina.dto;

import java.util.List;

public record UploadResponseDTO(
        String message,
        List<UploadedFileDTO> files
) {
    public record UploadedFileDTO(String name, String url) {}
}
