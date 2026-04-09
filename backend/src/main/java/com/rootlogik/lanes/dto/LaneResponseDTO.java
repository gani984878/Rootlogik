package com.rootlogik.lanes.dto;

public class LaneResponseDTO {

    private Long id;
    private String name;
    private String originCity;
    private String destinationCity;

    public LaneResponseDTO() {}

    public LaneResponseDTO(Long id, String name, String originCity, String destinationCity) {
        this.id = id;
        this.name = name;
        this.originCity = originCity;
        this.destinationCity = destinationCity;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getOriginCity() { return originCity; }
    public void setOriginCity(String originCity) { this.originCity = originCity; }

    public String getDestinationCity() { return destinationCity; }
    public void setDestinationCity(String destinationCity) { this.destinationCity = destinationCity; }
}
