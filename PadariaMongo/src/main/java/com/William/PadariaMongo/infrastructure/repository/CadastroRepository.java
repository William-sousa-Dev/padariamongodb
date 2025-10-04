package com.William.PadariaMongo.infrastructure.repository;

import com.William.PadariaMongo.infrastructure.entitys.Cadastro;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CadastroRepository extends MongoRepository<Cadastro, String> {
}