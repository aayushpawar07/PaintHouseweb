package com.maapainthouse;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CatalogIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void publicCatalogueReturnsSeededAsianPaintsAndCategories() throws Exception {
        mockMvc.perform(get("/api/v1/public/brands"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(7)))
                .andExpect(jsonPath("$[0].name", is("Asian Paints")))
                .andExpect(jsonPath("$[*].slug", hasItem("birla-opus-paints")))
                .andExpect(jsonPath("$[*].slug", not(hasItem("dulux"))))
                .andExpect(jsonPath("$[0].authorizedDealer", is(false)));

        mockMvc.perform(get("/api/v1/public/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(10)));

        mockMvc.perform(get("/api/v1/public/settings"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.ownerName", is("Yogesh Pawar")))
                .andExpect(jsonPath("$.phoneNumber", is("+91 7723935247")))
                .andExpect(jsonPath("$.whatsappNumber", is("917723935247")));

        mockMvc.perform(get("/api/v1/public/products")
                        .param("brandSlug", "asian-paints")
                        .param("size", "50"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements", greaterThanOrEqualTo(24)))
                .andExpect(jsonPath("$.content[0].availabilityStatus", is("ENQUIRE_AVAILABILITY")));
    }

    @Test
    void publicEnquirySubmissionAndAdminWorkflow() throws Exception {
        // Unauthorized admin dashboard must be rejected
        mockMvc.perform(get("/api/v1/admin/dashboard"))
                .andExpect(status().isForbidden());

        // Public enquiry creation succeeds
        String enquiryJson = objectMapper.writeValueAsString(Map.of(
                "customerName", "Ramesh Verma",
                "phone", "9876543210",
                "productName", "Royale Luxury Emulsion",
                "message", "Need 10 L pack estimate for 2 rooms in Bichhua"
        ));

        MvcResult enqResult = mockMvc.perform(post("/api/v1/public/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(enquiryJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status", is("NEW")))
                .andReturn();

        long enquiryId = objectMapper.readTree(enqResult.getResponse().getContentAsString()).get("id").asLong();

        // Admin login
        String loginJson = objectMapper.writeValueAsString(Map.of(
                "username", "testadmin",
                "password", "test-admin-password-value"
        ));

        MvcResult loginResult = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token", not(emptyString())))
                .andReturn();

        String token = objectMapper.readTree(loginResult.getResponse().getContentAsString()).get("token").asText();

        // Admin fetches dashboard metrics
        mockMvc.perform(get("/api/v1/admin/dashboard")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalProducts", is(73)))
                .andExpect(jsonPath("$.totalEnquiries", greaterThanOrEqualTo(1)));

        // Admin updates enquiry status
        mockMvc.perform(patch("/api/v1/admin/enquiries/" + enquiryId + "/status")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"CONTACTED\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status", is("CONTACTED")));

        // Admin creates a new product (verifies ID sequence after Flyway explicit IDs)
        String newProductJson = objectMapper.writeValueAsString(Map.ofEntries(
                Map.entry("name", "Test Custom Exterior Coating"),
                Map.entry("slug", "test-custom-exterior-coating"),
                Map.entry("brandId", 1),
                Map.entry("categoryId", 2),
                Map.entry("paintType", "Exterior Emulsion"),
                Map.entry("usageArea", "EXTERIOR"),
                Map.entry("finish", "Soft Sheen"),
                Map.entry("shortDescription", "Sample new product created from admin dashboard"),
                Map.entry("detailedDescription", "Full details"),
                Map.entry("surfaceSuitability", "Exterior plaster"),
                Map.entry("coverage", "100 sq.ft/L"),
                Map.entry("applicationInstructions", "Apply 2 coats"),
                Map.entry("featured", false),
                Map.entry("active", true),
                Map.entry("availabilityStatus", "IN_STOCK"),
                Map.entry("variants", List.of(Map.of(
                        "sizeLabel", "4 L",
                        "unit", "Litre",
                        "price", 1450,
                        "stockQuantity", 5,
                        "availabilityStatus", "IN_STOCK"
                )))
        ));

        MvcResult createResult = mockMvc.perform(post("/api/v1/admin/products")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(newProductJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name", is("Test Custom Exterior Coating")))
                .andReturn();

        JsonNode createdNode = objectMapper.readTree(createResult.getResponse().getContentAsString());
        long createdId = createdNode.get("id").asLong();

        // Deactivate created product
        mockMvc.perform(delete("/api/v1/admin/products/" + createdId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isNoContent());
    }
}
