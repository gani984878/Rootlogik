package com.rootlogik.lanes.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.rootlogik.lanes.dto.LaneRequestDTO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.BEFORE_EACH_TEST_METHOD)
class LaneControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private LaneRequestDTO buildRequest(String name, String origin, String destination) {
        LaneRequestDTO dto = new LaneRequestDTO();
        dto.setName(name);
        dto.setOriginCity(origin);
        dto.setDestinationCity(destination);
        return dto;
    }

    @Test
    void createLane_thenGetAll_returnsOne() throws Exception {
        mockMvc.perform(post("/api/lanes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(buildRequest("Route 66", "Chicago", "Los Angeles"))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.name").value("Route 66"));

        mockMvc.perform(get("/api/lanes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void createLane_withBlankName_returns400WithFieldError() throws Exception {
        mockMvc.perform(post("/api/lanes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(buildRequest("", "Chicago", "Dallas"))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.fieldErrors.name").isArray());
    }

    @Test
    void updateLane_thenGetById_reflectsChange() throws Exception {
        String createResponse = mockMvc.perform(post("/api/lanes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(buildRequest("Old Name", "NYC", "Miami"))))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();

        long id = objectMapper.readTree(createResponse).get("id").asLong();

        mockMvc.perform(put("/api/lanes/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(buildRequest("New Name", "NYC", "Miami"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("New Name"));
    }

    @Test
    void deleteLane_thenGetById_returns404() throws Exception {
        String createResponse = mockMvc.perform(post("/api/lanes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(buildRequest("Temp Lane", "Austin", "Seattle"))))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();

        long id = objectMapper.readTree(createResponse).get("id").asLong();

        mockMvc.perform(delete("/api/lanes/" + id))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/lanes/" + id))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void getLane_withNonExistentId_returns404() throws Exception {
        mockMvc.perform(get("/api/lanes/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value(containsString("9999")));
    }
}
