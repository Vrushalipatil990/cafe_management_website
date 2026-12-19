package com.viorra.cafe.exception;

public class TableUnavailableException
        extends RuntimeException {

    public TableUnavailableException(String message) {
        super(message);
    }
}