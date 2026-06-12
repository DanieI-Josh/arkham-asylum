package br.com.arkham.controller;

import br.com.arkham.model.Usuario;
import br.com.arkham.service.UsuarioService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import br.com.arkham.dto.LoginRequest;
import br.com.arkham.dto.LoginResponse;
import br.com.arkham.security.JwtService;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioService service;
    private final JwtService jwtService;

    public UsuarioController(
            UsuarioService service,
            JwtService jwtService
    ) {

        this.service = service;
        this.jwtService = jwtService;

    }

    @GetMapping
    public List<Usuario> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public Usuario buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    public Usuario salvar(@RequestBody Usuario usuario) {
        return service.salvar(usuario);
    }

    @PostMapping("/login")
    public LoginResponse login(
        @RequestBody LoginRequest request) {

        Usuario usuarioBanco =
            service.buscarPorLogin(
                request.getLogin()
            );

        if(usuarioBanco == null){

            throw new RuntimeException(
                "Usuário não encontrado"
            );

        }

        if(
            !usuarioBanco.getSenha()
                .equals(request.getSenha())
        ){

            throw new RuntimeException(
                "Senha inválida"
            );

        }

        String token =
            jwtService.gerarToken(
                usuarioBanco.getLogin()
            );

        return new LoginResponse(token);

    }

}