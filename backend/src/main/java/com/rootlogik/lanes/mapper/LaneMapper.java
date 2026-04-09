package com.rootlogik.lanes.mapper;

import com.rootlogik.lanes.dto.LaneRequestDTO;
import com.rootlogik.lanes.dto.LaneResponseDTO;
import com.rootlogik.lanes.entity.Lane;
import org.springframework.stereotype.Component;

@Component
public class LaneMapper {

    public LaneResponseDTO toResponseDTO(Lane lane) {
        return new LaneResponseDTO(
                lane.getId(),
                lane.getName(),
                lane.getOriginCity(),
                lane.getDestinationCity()
        );
    }

    public Lane toEntity(LaneRequestDTO dto) {
        Lane lane = new Lane();
        lane.setName(dto.getName());
        lane.setOriginCity(dto.getOriginCity());
        lane.setDestinationCity(dto.getDestinationCity());
        return lane;
    }

    public void updateEntityFromDTO(LaneRequestDTO dto, Lane lane) {
        lane.setName(dto.getName());
        lane.setOriginCity(dto.getOriginCity());
        lane.setDestinationCity(dto.getDestinationCity());
    }
}
