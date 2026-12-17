package com.maapainthouse.config;

import com.maapainthouse.entity.AdminUser;
import com.maapainthouse.repository.AdminUserRepository;
import java.security.SecureRandom;
import java.util.Base64;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.username:admin}")
    private String adminUsername;

    @Value("${app.admin.password:}")
    private String adminPassword;

    public DataInitializer(AdminUserRepository adminUserRepository, PasswordEncoder passwordEncoder) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (adminUserRepository.findByUsername(adminUsername).isPresent()) {
            return;
        }
        String rawPassword = adminPassword;
        if (rawPassword == null || rawPassword.isBlank()) {
            byte[] bytes = new byte[12];
            new SecureRandom().nextBytes(bytes);
            rawPassword = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
            log.warn("No ADMIN_PASSWORD configured. Generated one-time bootstrap password for '{}': {}",
                    adminUsername, rawPassword);
        }
        AdminUser admin = new AdminUser();
        admin.setUsername(adminUsername);
        admin.setPasswordHash(passwordEncoder.encode(rawPassword));
        admin.setRole("ROLE_ADMIN");
        admin.setActive(true);
        adminUserRepository.save(admin);
    }
}
