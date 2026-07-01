package com.hexagon.schoolservice.exception;

public class SchoolNotFoundException extends RuntimeException {
    public SchoolNotFoundException(int id) {
        super("Escola não encontrada com id: " + id);
    }
}
