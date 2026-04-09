package com.rootlogik.lanes.service;

import com.rootlogik.lanes.dto.LaneRequestDTO;
import com.rootlogik.lanes.dto.LaneResponseDTO;
import com.rootlogik.lanes.entity.Lane;
import com.rootlogik.lanes.exception.LaneNotFoundException;
import com.rootlogik.lanes.mapper.LaneMapper;
import com.rootlogik.lanes.repository.LaneRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LaneServiceTest {

    @Mock
    private LaneRepository laneRepository;

    @Mock
    private LaneMapper laneMapper;

    @InjectMocks
    private LaneService laneService;

    private Lane sampleLane;
    private LaneResponseDTO sampleResponse;
    private LaneRequestDTO sampleRequest;

    @BeforeEach
    void setUp() {
        sampleLane = new Lane();
        sampleLane.setId(1L);
        sampleLane.setName("Test Lane");
        sampleLane.setOriginCity("Chicago");
        sampleLane.setDestinationCity("Dallas");

        sampleResponse = new LaneResponseDTO(1L, "Test Lane", "Chicago", "Dallas");

        sampleRequest = new LaneRequestDTO();
        sampleRequest.setName("Test Lane");
        sampleRequest.setOriginCity("Chicago");
        sampleRequest.setDestinationCity("Dallas");
    }

    @Test
    void findAll_returnsMappedList() {
        when(laneRepository.findAll()).thenReturn(List.of(sampleLane));
        when(laneMapper.toResponseDTO(sampleLane)).thenReturn(sampleResponse);

        List<LaneResponseDTO> result = laneService.findAll();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getName()).isEqualTo("Test Lane");
        verify(laneRepository).findAll();
    }

    @Test
    void findById_whenExists_returnsDTO() {
        when(laneRepository.findById(1L)).thenReturn(Optional.of(sampleLane));
        when(laneMapper.toResponseDTO(sampleLane)).thenReturn(sampleResponse);

        LaneResponseDTO result = laneService.findById(1L);

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getName()).isEqualTo("Test Lane");
    }

    @Test
    void findById_whenNotFound_throwsException() {
        when(laneRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> laneService.findById(99L))
                .isInstanceOf(LaneNotFoundException.class)
                .hasMessageContaining("99");
    }

    @Test
    void create_savesAndReturnsMappedDTO() {
        when(laneMapper.toEntity(sampleRequest)).thenReturn(sampleLane);
        when(laneRepository.save(sampleLane)).thenReturn(sampleLane);
        when(laneMapper.toResponseDTO(sampleLane)).thenReturn(sampleResponse);

        LaneResponseDTO result = laneService.create(sampleRequest);

        assertThat(result.getName()).isEqualTo("Test Lane");
        verify(laneRepository).save(any(Lane.class));
    }

    @Test
    void update_whenExists_updatesAndReturnsMappedDTO() {
        when(laneRepository.findById(1L)).thenReturn(Optional.of(sampleLane));
        doNothing().when(laneMapper).updateEntityFromDTO(sampleRequest, sampleLane);
        when(laneRepository.save(sampleLane)).thenReturn(sampleLane);
        when(laneMapper.toResponseDTO(sampleLane)).thenReturn(sampleResponse);

        LaneResponseDTO result = laneService.update(1L, sampleRequest);

        assertThat(result.getId()).isEqualTo(1L);
        verify(laneMapper).updateEntityFromDTO(sampleRequest, sampleLane);
    }

    @Test
    void delete_whenExists_deletesById() {
        when(laneRepository.existsById(1L)).thenReturn(true);
        doNothing().when(laneRepository).deleteById(1L);

        laneService.delete(1L);

        verify(laneRepository).deleteById(1L);
    }

    @Test
    void delete_whenNotFound_throwsException() {
        when(laneRepository.existsById(99L)).thenReturn(false);

        assertThatThrownBy(() -> laneService.delete(99L))
                .isInstanceOf(LaneNotFoundException.class);
    }
}
