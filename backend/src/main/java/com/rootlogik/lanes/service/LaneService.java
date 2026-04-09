package com.rootlogik.lanes.service;

import com.rootlogik.lanes.dto.LaneRequestDTO;
import com.rootlogik.lanes.dto.LaneResponseDTO;
import com.rootlogik.lanes.entity.Lane;
import com.rootlogik.lanes.exception.LaneNotFoundException;
import com.rootlogik.lanes.mapper.LaneMapper;
import com.rootlogik.lanes.repository.LaneRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LaneService {

    private static final Logger log = LoggerFactory.getLogger(LaneService.class);

    private final LaneRepository laneRepository;
    private final LaneMapper laneMapper;

    public LaneService(LaneRepository laneRepository, LaneMapper laneMapper) {
        this.laneRepository = laneRepository;
        this.laneMapper = laneMapper;
    }

    public List<LaneResponseDTO> findAll() {
        return laneRepository.findAll()
                .stream()
                .map(laneMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    public LaneResponseDTO findById(Long id) {
        Lane lane = laneRepository.findById(id)
                .orElseThrow(() -> new LaneNotFoundException(id));
        return laneMapper.toResponseDTO(lane);
    }

    @Transactional
    public LaneResponseDTO create(LaneRequestDTO dto) {
        Lane lane = laneMapper.toEntity(dto);
        Lane saved = laneRepository.save(lane);
        log.info("Created lane [id={}, name={}]", saved.getId(), saved.getName());
        return laneMapper.toResponseDTO(saved);
    }

    @Transactional
    public LaneResponseDTO update(Long id, LaneRequestDTO dto) {
        Lane lane = laneRepository.findById(id)
                .orElseThrow(() -> new LaneNotFoundException(id));
        laneMapper.updateEntityFromDTO(dto, lane);
        Lane saved = laneRepository.save(lane);
        log.info("Updated lane [id={}, name={}]", saved.getId(), saved.getName());
        return laneMapper.toResponseDTO(saved);
    }

    @Transactional
    public void delete(Long id) {
        if (!laneRepository.existsById(id)) {
            throw new LaneNotFoundException(id);
        }
        laneRepository.deleteById(id);
        log.info("Deleted lane [id={}]", id);
    }
}
