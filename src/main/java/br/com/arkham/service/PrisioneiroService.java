package br.com.arkham.service;

import br.com.arkham.model.Prisioneiro;
import br.com.arkham.repository.PrisioneiroRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PrisioneiroService {

    private final PrisioneiroRepository repository;

    public PrisioneiroService(PrisioneiroRepository repository) {
        this.repository = repository;
    }

    public List<Prisioneiro> listarTodos() {
        return repository.findAll();
    }

    public Prisioneiro salvar(Prisioneiro prisioneiro) {
        return repository.save(prisioneiro);
    }

    public Prisioneiro buscarPorId(Long id) {
        return repository.findById(id).orElse(null);
    }

    public void excluir(Long id) {
        repository.deleteById(id);
    }
}