package br.com.arkham.repository;

import br.com.arkham.model.Prisioneiro;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PrisioneiroRepository extends JpaRepository<Prisioneiro, Long> {

}