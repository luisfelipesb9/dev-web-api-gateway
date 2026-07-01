package com.hexagon.studentservice.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "students")
public class Student {
    @Id
    private String id;

    @NotBlank(message = "name é obrigatório")
    private String name;

    @Min(value = 1, message = "age deve ser positivo")
    private int age;

    @NotBlank(message = "gender é obrigatório")
    private String gender;

    private Integer schoolId;
}
