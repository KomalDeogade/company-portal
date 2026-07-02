package com.company.portal.util;

import java.text.Normalizer;
import java.util.Locale;
import java.util.Optional;
import java.util.UUID;
import org.springframework.util.StringUtils;

public final class FileNameUtils {

    private FileNameUtils() {
    }

    public static String cleanOriginalFilename(String filename) {
        String cleanName = Optional.ofNullable(filename)
                .map(StringUtils::cleanPath)
                .orElse("model.ifc");

        String normalized = Normalizer.normalize(cleanName, Normalizer.Form.NFKC);
        return normalized.replaceAll("[\\\\/:*?\"<>|]", "_");
    }

    public static String extensionOf(String filename) {
        String cleanName = cleanOriginalFilename(filename);
        int dotIndex = cleanName.lastIndexOf('.');
        if (dotIndex < 0 || dotIndex == cleanName.length() - 1) {
            return "";
        }
        return cleanName.substring(dotIndex + 1).toLowerCase(Locale.ROOT);
    }

    public static String storageFilename(String extension) {
        return UUID.randomUUID() + "." + extension.toLowerCase(Locale.ROOT);
    }
}
