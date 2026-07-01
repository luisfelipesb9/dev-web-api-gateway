package com.hexagon.studentservice.service;

import com.hexagon.studentservice.client.SchoolClient;
import com.hexagon.studentservice.dto.School;
import com.hexagon.studentservice.dto.StudentResponse;
import com.hexagon.studentservice.exception.StudentNotFoundException;
import com.hexagon.studentservice.model.Student;
import com.hexagon.studentservice.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class StudentService {
    private final StudentRepository studentRepository;
    private final SchoolClient schoolClient;

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public StudentResponse fetchStudentById(String id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));

        School school = null;
        try {
            school = schoolClient.getSchoolById(student.getSchoolId());
        } catch (Exception e) {
            log.warn("school-service indisponível ao buscar schoolId {}: {}", student.getSchoolId(), e.getMessage());
        }

        return new StudentResponse(student.getId(), student.getName(),
                student.getAge(), student.getGender(), school);
    }

    public List<Student> fetchStudents() {
        return studentRepository.findAll();
    }

    public Student updateStudent(String id, Student request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
        existing.setName(request.getName());
        existing.setAge(request.getAge());
        existing.setGender(request.getGender());
        existing.setSchoolId(request.getSchoolId());
        return studentRepository.save(existing);
    }

    public void deleteStudent(String id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }
}
