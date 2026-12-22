package br.edu.ifrn.delacocina.service;

import br.edu.ifrn.delacocina.dto.UploadResponseDTO.UploadedFileDTO;
import br.edu.ifrn.delacocina.exception.InvalidFileException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.*;

@Service
public class FileStorageService {

    private static final long MAX_FILE_SIZE_BYTES = 5L * 1024L * 1024L;
    private static final int MAX_FILES_PER_REQUEST = 10;

    private static final Map<String, Set<String>> ALLOWED_MIME_EXTENSIONS = Map.of(
            "image/jpeg", Set.of(".jpg", ".jpeg"),
            "image/png", Set.of(".png"),
            "image/webp", Set.of(".webp"),
            "image/gif", Set.of(".gif")
    );

    private static final Map<String, String> CANONICAL_MIME_EXTENSION = Map.of(
            "image/jpeg", ".jpg",
            "image/png", ".png",
            "image/webp", ".webp",
            "image/gif", ".gif"
    );

    private final Path uploadRoot;
    private final String publicBaseUrl;

    public FileStorageService(
            @Value("${app.upload.dir:./uploads}") String uploadDir,
            @Value("${app.public-base-url:http://localhost:8080}") String publicBaseUrl
    ) {
        this.uploadRoot = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.publicBaseUrl = publicBaseUrl.replaceAll("/+$", "");
        try {
            Files.createDirectories(this.uploadRoot);
        } catch (IOException e) {
            throw new IllegalStateException("No se pudo inicializar el directorio de uploads", e);
        }
    }

    public List<UploadedFileDTO> storeImages(List<MultipartFile> files) {
        if (files == null || files.isEmpty()) {
            throw new InvalidFileException("Ningún archivo enviado.");
        }
        if (files.size() > MAX_FILES_PER_REQUEST) {
            throw new InvalidFileException("Máximo " + MAX_FILES_PER_REQUEST + " archivos por solicitud.");
        }

        List<UploadedFileDTO> stored = new ArrayList<>();
        for (MultipartFile file : files) {
            stored.add(storeSingleImage(file));
        }
        return stored;
    }

    private UploadedFileDTO storeSingleImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("Archivo vacío no permitido.");
        }
        if (file.getSize() > MAX_FILE_SIZE_BYTES) {
            throw new InvalidFileException("El archivo excede el límite permitido de 5MB.");
        }

        String originalName = Optional.ofNullable(file.getOriginalFilename()).orElse("image");
        if (originalName.contains("..") || originalName.contains("/") || originalName.contains("\\")) {
            throw new InvalidFileException("Nombre de archivo inválido.");
        }

        String lowerName = originalName.toLowerCase(Locale.ROOT);
        if (lowerName.endsWith(".svg") || lowerName.endsWith(".html") || lowerName.endsWith(".htm") || lowerName.endsWith(".js")) {
            throw new InvalidFileException("Tipo de archivo activo no permitido por seguridad.");
        }

        String contentType = Optional.ofNullable(file.getContentType())
                .map(s -> s.toLowerCase(Locale.ROOT).split(";")[0].trim())
                .orElse("");

        Set<String> validExtensions = ALLOWED_MIME_EXTENSIONS.get(contentType);
        String extension = CANONICAL_MIME_EXTENSION.get(contentType);
        if (validExtensions == null || extension == null) {
            throw new InvalidFileException("Formato no soportado. Use JPEG, PNG, WebP o GIF.");
        }

        int dotIdx = lowerName.lastIndexOf('.');
        if (dotIdx >= 0) {
            String providedExt = lowerName.substring(dotIdx);
            if (!validExtensions.contains(providedExt)) {
                throw new InvalidFileException("La extensión del archivo no coincide con su tipo MIME.");
            }
        }

        // Security: verify file magic bytes to prevent MIME spoofing / stored XSS
        if (!matchesImageMagicBytes(file, contentType)) {
            throw new InvalidFileException("El contenido del archivo no corresponde a una imagen válida.");
        }

        String storedFilename = UUID.randomUUID() + extension;
        Path targetPath = uploadRoot.resolve(storedFilename).normalize();
        if (!targetPath.startsWith(uploadRoot)) {
            throw new InvalidFileException("Ruta de destino inválida.");
        }

        try (InputStream inputStream = file.getInputStream()) {
            Files.copy(inputStream, targetPath, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new IllegalStateException("Error al almacenar el archivo.", e);
        }

        String sanitizedDisplayName = originalName.replaceAll("[^a-zA-Z0-9._ -]", "_");
        return new UploadedFileDTO(sanitizedDisplayName, publicBaseUrl + "/uploads/" + storedFilename);
    }

    private boolean matchesImageMagicBytes(MultipartFile file, String contentType) {
        byte[] header;
        try (InputStream is = file.getInputStream()) {
            header = is.readNBytes(12);
        } catch (IOException e) {
            return false;
        }
        int read = header.length;
        if (read < 4) {
            return false;
        }

        return switch (contentType) {
            case "image/png" ->
                    read >= 8
                    && (header[0] & 0xFF) == 0x89
                    && header[1] == 0x50
                    && header[2] == 0x4E
                    && header[3] == 0x47
                    && header[4] == 0x0D
                    && header[5] == 0x0A
                    && header[6] == 0x1A
                    && header[7] == 0x0A;
            case "image/jpeg" ->
                    (header[0] & 0xFF) == 0xFF
                    && (header[1] & 0xFF) == 0xD8
                    && (header[2] & 0xFF) == 0xFF;
            case "image/gif" ->
                    read >= 6
                    && header[0] == 'G' && header[1] == 'I' && header[2] == 'F'
                    && header[3] == '8' && (header[4] == '7' || header[4] == '9')
                    && header[5] == 'a';
            case "image/webp" ->
                    read >= 12
                    && header[0] == 'R' && header[1] == 'I' && header[2] == 'F' && header[3] == 'F'
                    && header[8] == 'W' && header[9] == 'E' && header[10] == 'B' && header[11] == 'P';
            default -> false;
        };
    }
}
