package com.rootlogik.lanes.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

import java.util.List;
import java.util.Map;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiErrorDTO {

    private final int status;
    private final String message;
    private final Map<String, List<String>> fieldErrors;

    public ApiErrorDTO(int status, String message) {
        this.status = status;
        this.message = message;
        this.fieldErrors = null;
    }

    public ApiErrorDTO(int status, String message, Map<String, List<String>> fieldErrors) {
        this.status = status;
        this.message = message;
        this.fieldErrors = fieldErrors;
    }

    public int getStatus() { return status; }
    public String getMessage() { return message; }
    public Map<String, List<String>> getFieldErrors() { return fieldErrors; }
}
