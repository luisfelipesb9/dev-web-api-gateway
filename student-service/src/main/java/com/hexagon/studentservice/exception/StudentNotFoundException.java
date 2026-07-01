package com.hexagon.studentservice.exception;

public class StudentNotFoundException extends RuntimeException {
    public StudentNotFoundException(String id) {
        super("Estudante não encontrado com id: " + id);
    }
}
