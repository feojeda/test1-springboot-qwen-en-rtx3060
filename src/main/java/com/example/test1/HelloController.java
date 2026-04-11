package com.example.test1;

import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@RestController
public class HelloController {

    @GetMapping("/")
    public String hello() {
        return "Hola mundo";
    }

    @PostMapping("/hello")
    public String helloSecure(@Valid @RequestBody HelloRequest request) {
        // Sanitize input
        String sanitized = request.getName()
            .trim()
            .replaceAll("[^\\p{ASCII}]", " ")  // Remove non-ASCII characters
            .substring(0, Math.min(100, request.getName().length()));
        return "Hola " + sanitized;
    }

    public static class HelloRequest {
        @NotBlank(message = "Nombre es requerido")
        @Size(max = 100, message = "Nombre demasiado largo")
        private String name;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
    }
}
