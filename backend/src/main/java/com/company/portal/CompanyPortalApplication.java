package com.company.portal;

import com.company.portal.config.StorageProperties;
import com.company.portal.config.CorsProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties({StorageProperties.class, CorsProperties.class})
public class CompanyPortalApplication {

    public static void main(String[] args) {
        SpringApplication.run(CompanyPortalApplication.class, args);
    }
}
