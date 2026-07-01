package com.hexagon.studentservice.client;

import com.hexagon.studentservice.dto.School;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "schoolservice")
public interface SchoolClient {
    @GetMapping("/school/{id}")
    School getSchoolById(@PathVariable int id);
}
