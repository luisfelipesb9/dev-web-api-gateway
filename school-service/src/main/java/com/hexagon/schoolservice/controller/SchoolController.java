package com.hexagon.schoolservice.controller;

import com.hexagon.schoolservice.dto.SchoolRequest;
import com.hexagon.schoolservice.dto.SchoolResponse;
import com.hexagon.schoolservice.service.SchoolService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping(value = "/school")
@RestController
@RequiredArgsConstructor
public class SchoolController {
    private final SchoolService schoolService;

    @PostMapping
    public ResponseEntity<SchoolResponse> addSchool(@Valid @RequestBody SchoolRequest school) {
        return ResponseEntity.ok(schoolService.addSchool(school));
    }

    @GetMapping
    public ResponseEntity<List<SchoolResponse>> fetchSchools() {
        return ResponseEntity.ok(schoolService.fetchSchools());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SchoolResponse> fetchSchoolById(@PathVariable int id) {
        return ResponseEntity.ok(schoolService.fetchSchoolById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SchoolResponse> updateSchool(@PathVariable int id, @Valid @RequestBody SchoolRequest school) {
        return ResponseEntity.ok(schoolService.updateSchool(id, school));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSchool(@PathVariable int id) {
        schoolService.deleteSchool(id);
        return ResponseEntity.noContent().build();
    }
}
