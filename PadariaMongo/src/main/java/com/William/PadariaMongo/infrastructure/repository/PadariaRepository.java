package com.William.PadariaMongo.infrastructure.repository;

import com.William.PadariaMongo.infrastructure.entitys.Padaria;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PadariaRepository extends MongoRepository<Padaria, String> {
}