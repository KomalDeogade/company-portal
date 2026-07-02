package com.company.portal.constants;

import java.util.Set;

public final class FileConstants {

    public static final String IFC_EXTENSION = "ifc";
    public static final Set<String> IFC_CONTENT_TYPES = Set.of(
            "application/octet-stream",
            "application/x-step",
            "application/step",
            "model/ifc",
            "text/plain"
    );

    private FileConstants() {
    }
}
