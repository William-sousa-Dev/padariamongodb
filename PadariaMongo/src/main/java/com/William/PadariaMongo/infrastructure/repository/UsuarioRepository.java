package com.William.PadariaMongo.infrastructure.repository;

import com.William.PadariaMongo.infrastructure.entitys.Usuario;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UsuarioRepository extends MongoRepository<Usuario, String> {

    Optional<Usuario> findByCpf(String cpf);

    void deleteByCpf(String cpf);
}