package com.hexagon.schoolservice.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class SchoolRequest {
    @NotBlank(message = "schoolName é obrigatório")
    private String schoolName;

    @NotBlank(message = "location é obrigatório")
    private String location;

    @NotBlank(message = "principalName é obrigatório")
    private String principalName;
}
