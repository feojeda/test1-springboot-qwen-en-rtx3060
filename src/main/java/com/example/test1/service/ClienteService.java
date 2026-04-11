package com.example.test1.service;

import com.example.test1.domain.Cliente;
import com.example.test1.dto.ClienteRequest;
import com.example.test1.dto.ClienteResponse;
import com.example.test1.repository.ClienteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ClienteService {

    private final ClienteRepository clienteRepository;

    public ClienteService(ClienteRepository clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    public ClienteResponse crearCliente(ClienteRequest request) {
        Cliente cliente = new Cliente();
        cliente.setNombre(request.getNombre());
        cliente.setDireccion(request.getDireccion());
        cliente.setEdad(request.getEdad());
        cliente.setFechaCreacion(LocalDateTime.now());

        Cliente saved = clienteRepository.save(cliente);
        return mapearAResponse(saved);
    }

    public List<ClienteResponse> obtenerTodosLosClientes() {
        return clienteRepository.findAll().stream()
                .map(this::mapearAResponse)
                .collect(Collectors.toList());
    }

    public ClienteResponse obtenerClientePorId(Long id) {
        return clienteRepository.findById(id)
                .map(this::mapearAResponse)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado con ID: " + id));
    }

    public ClienteResponse actualizarCliente(Long id, ClienteRequest request) {
        Cliente cliente = clienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado con ID: " + id));

        cliente.setNombre(request.getNombre());
        cliente.setDireccion(request.getDireccion());
        cliente.setEdad(request.getEdad());

        return mapearAResponse(clienteRepository.save(cliente));
    }

    public void eliminarCliente(Long id) {
        if (!clienteRepository.existsById(id)) {
            throw new RuntimeException("Cliente no encontrado con ID: " + id);
        }
        clienteRepository.deleteById(id);
    }

    private ClienteResponse mapearAResponse(Cliente cliente) {
        ClienteResponse response = new ClienteResponse();
        response.setId(cliente.getId());
        response.setNombre(cliente.getNombre());
        response.setDireccion(cliente.getDireccion());
        response.setEdad(cliente.getEdad());
        response.setFechaCreacion(cliente.getFechaCreacion());
        return response;
    }
}
