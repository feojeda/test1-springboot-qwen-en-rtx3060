package com.example.test1.dto;

import java.time.LocalDateTime;

public class ClienteResponse {

    private Long id;
    private String nombre;
    private String direccion;
    private Integer edad;
    private LocalDateTime fechaCreacion;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getDireccion() { return direccion; }
    public void setDireccion(String direccion) { this.direccion = direccion; }

    public Integer getEdad() { return edad; }
    public void setEdad(Integer edad) { this.edad = edad; }

    public LocalDateTime getFechaCreacion() { return fechaCreacion; }
    public void setFechaCreacion(LocalDateTime fechaCreacion) { this.fechaCreacion = fechaCreacion; }

    // Constructor for JSON serialization
    public ClienteResponse() {
    }

    public ClienteResponse(Long id, String nombre, String direccion, Integer edad, LocalDateTime fechaCreacion) {
        this.id = id;
        this.nombre = nombre;
        this.direccion = direccion;
        this.edad = edad;
        this.fechaCreacion = fechaCreacion;
    }
}
