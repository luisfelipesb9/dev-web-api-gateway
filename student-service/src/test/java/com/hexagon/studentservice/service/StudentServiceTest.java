package com.hexagon.studentservice.service;

import com.hexagon.studentservice.client.SchoolClient;
import com.hexagon.studentservice.dto.StudentResponse;
import com.hexagon.studentservice.exception.StudentNotFoundException;
import com.hexagon.studentservice.model.Student;
import com.hexagon.studentservice.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private SchoolClient schoolClient;

    @InjectMocks
    private StudentService studentService;

    @Test
    void createStudent_deveSalvarERetornarStudent() {
        Student student = new Student(null, "Maria", 20, "F", 1);
        Student saved = new Student("abc123", "Maria", 20, "F", 1);
        when(studentRepository.save(any(Student.class))).thenReturn(saved);

        Student result = studentService.createStudent(student);

        assertThat(result.getId()).isEqualTo("abc123");
        assertThat(result.getName()).isEqualTo("Maria");
    }

    @Test
    void fetchStudents_deveRetornarListaVazia_quandoNaoHaEstudantes() {
        when(studentRepository.findAll()).thenReturn(Collections.emptyList());

        List<Student> result = studentService.fetchStudents();

        assertThat(result).isEmpty();
    }

    @Test
    void fetchStudentById_deveLancarExcecao_quandoNaoExiste() {
        when(studentRepository.findById("id-inexistente")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.fetchStudentById("id-inexistente"))
                .isInstanceOf(StudentNotFoundException.class)
                .hasMessageContaining("id-inexistente");
    }
}
