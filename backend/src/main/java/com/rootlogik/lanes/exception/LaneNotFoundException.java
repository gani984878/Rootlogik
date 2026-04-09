package com.rootlogik.lanes.exception;

public class LaneNotFoundException extends RuntimeException {

    public LaneNotFoundException(Long id) {
        super("Lane not found with id: " + id);
    }
}
