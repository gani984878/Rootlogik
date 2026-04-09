package com.rootlogik.lanes.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class LaneRequestDTO {

    @NotBlank(message = "Lane name is required")
    @Size(max = 100, message = "Lane name must not exceed 100 characters")
    private String name;

    @Size(max = 100, message = "Origin city must not exceed 100 characters")
    private String originCity;

    @Size(max = 100, message = "Destination city must not exceed 100 characters")
    private String destinationCity;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getOriginCity() { return originCity; }
    public void setOriginCity(String originCity) { this.originCity = originCity; }

    public String getDestinationCity() { return destinationCity; }
    public void setDestinationCity(String destinationCity) { this.destinationCity = destinationCity; }
}
