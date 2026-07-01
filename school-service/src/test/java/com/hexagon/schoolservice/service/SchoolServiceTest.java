package com.hexagon.schoolservice.service;

import com.hexagon.schoolservice.dto.SchoolRequest;
import com.hexagon.schoolservice.dto.SchoolResponse;
import com.hexagon.schoolservice.entity.School;
import com.hexagon.schoolservice.exception.SchoolNotFoundException;
import com.hexagon.schoolservice.repository.SchoolRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SchoolServiceTest {

    @Mock
    private SchoolRepository schoolRepository;

    @InjectMocks
    private SchoolService schoolService;

    @Test
    void addSchool_deveSalvarERetornarSchoolResponse() {
        SchoolRequest request = new SchoolRequest("UFMG", "Belo Horizonte", "João Silva");
        School saved = new School(1, "UFMG", "Belo Horizonte", "João Silva");
        when(schoolRepository.save(any(School.class))).thenReturn(saved);

        SchoolResponse response = schoolService.addSchool(request);

        assertThat(response.getId()).isEqualTo(1);
        assertThat(response.getSchoolName()).isEqualTo("UFMG");
    }

    @Test
    void fetchSchoolById_deveRetornarSchoolResponse_quandoExiste() {
        School school = new School(1, "USP", "São Paulo", "Maria");
        when(schoolRepository.findById(1)).thenReturn(Optional.of(school));

        SchoolResponse response = schoolService.fetchSchoolById(1);

        assertThat(response.getSchoolName()).isEqualTo("USP");
        assertThat(response.getLocation()).isEqualTo("São Paulo");
    }

    @Test
    void fetchSchoolById_deveLancarExcecao_quandoNaoExiste() {
        when(schoolRepository.findById(99)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> schoolService.fetchSchoolById(99))
                .isInstanceOf(SchoolNotFoundException.class)
                .hasMessageContaining("99");
    }
}
