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

        System.out.println("LOGIN RECEBIDO: " + request.getLogin());
        System.out.println("SENHA RECEBIDA: " + request.getSenha());

        Usuario usuarioBanco =
                service.buscarPorLogin(
                        request.getLogin()
                );

        if(usuarioBanco == null){

            System.out.println("USUARIO NÃO ENCONTRADO");

            throw new RuntimeException(
                    "Usuário não encontrado"
            );

        }

        System.out.println("LOGIN BANCO: " + usuarioBanco.getLogin());
        System.out.println("SENHA BANCO: " + usuarioBanco.getSenha());
        System.out.println("PERFIL BANCO: " + usuarioBanco.getPerfil());

        if(
                !usuarioBanco.getSenha()
                        .equals(request.getSenha())
        ){

            System.out.println("SENHA INVALIDA");

            throw new RuntimeException(
                    "Senha inválida"
            );

        }

        String token =
                jwtService.gerarToken(
                        usuarioBanco.getLogin()
                );

        System.out.println("LOGIN REALIZADO COM SUCESSO");

        return new LoginResponse(

                token,

                usuarioBanco.getLogin(),

                usuarioBanco.getPerfil().name()

        );

    }

}