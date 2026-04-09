package com.rootlogik.lanes.controller;

import com.rootlogik.lanes.dto.LaneRequestDTO;
import com.rootlogik.lanes.dto.LaneResponseDTO;
import com.rootlogik.lanes.service.LaneService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lanes")
public class LaneController {

    private final LaneService laneService;

    public LaneController(LaneService laneService) {
        this.laneService = laneService;
    }

    @GetMapping
    public ResponseEntity<List<LaneResponseDTO>> getAll() {
        return ResponseEntity.ok(laneService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LaneResponseDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(laneService.findById(id));
    }

    @PostMapping
    public ResponseEntity<LaneResponseDTO> create(@Valid @RequestBody LaneRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(laneService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LaneResponseDTO> update(@PathVariable Long id, @Valid @RequestBody LaneRequestDTO dto) {
        return ResponseEntity.ok(laneService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        laneService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
