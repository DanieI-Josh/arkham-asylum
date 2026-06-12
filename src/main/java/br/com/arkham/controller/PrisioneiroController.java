package br.com.arkham.controller;

import br.com.arkham.model.Prisioneiro;
import br.com.arkham.service.PrisioneiroService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/prisioneiros")
public class PrisioneiroController {

    private final PrisioneiroService service;

    public PrisioneiroController(PrisioneiroService service) {
        this.service = service;
    }

    @GetMapping
    public List<Prisioneiro> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public Prisioneiro buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    public Prisioneiro salvar(@RequestBody Prisioneiro prisioneiro) {
        return service.salvar(prisioneiro);
    }

    @PutMapping("/{id}")
    public Prisioneiro atualizar(
            @PathVariable Long id,
            @RequestBody Prisioneiro prisioneiro) {

        prisioneiro.setId(id);

        return service.salvar(prisioneiro);

    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}