package com.hexagon.schoolservice.service;

import com.hexagon.schoolservice.dto.SchoolRequest;
import com.hexagon.schoolservice.dto.SchoolResponse;
import com.hexagon.schoolservice.entity.School;
import com.hexagon.schoolservice.exception.SchoolNotFoundException;
import com.hexagon.schoolservice.repository.SchoolRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SchoolService {
    private final SchoolRepository schoolRepository;

    public SchoolResponse addSchool(SchoolRequest request) {
        School school = new School();
        school.setSchoolName(request.getSchoolName());
        school.setLocation(request.getLocation());
        school.setPrincipalName(request.getPrincipalName());
        return toResponse(schoolRepository.save(school));
    }

    public List<SchoolResponse> fetchSchools() {
        return schoolRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public SchoolResponse fetchSchoolById(int id) {
        School school = schoolRepository.findById(id)
                .orElseThrow(() -> new SchoolNotFoundException(id));
        return toResponse(school);
    }

    public SchoolResponse updateSchool(int id, SchoolRequest request) {
        School school = schoolRepository.findById(id)
                .orElseThrow(() -> new SchoolNotFoundException(id));
        school.setSchoolName(request.getSchoolName());
        school.setLocation(request.getLocation());
        school.setPrincipalName(request.getPrincipalName());
        return toResponse(schoolRepository.save(school));
    }

    public void deleteSchool(int id) {
        if (!schoolRepository.existsById(id)) {
            throw new SchoolNotFoundException(id);
        }
        schoolRepository.deleteById(id);
    }

    private SchoolResponse toResponse(School school) {
        return new SchoolResponse(school.getId(), school.getSchoolName(),
                school.getLocation(), school.getPrincipalName());
    }
}
