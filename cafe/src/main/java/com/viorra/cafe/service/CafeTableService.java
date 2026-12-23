package com.viorra.cafe.service;

import com.viorra.cafe.repository.CafeTableRepository;
import com.viorra.cafe.entity.CafeTable;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CafeTableService {

    private final CafeTableRepository cafeTableRepository;

    public CafeTableService(
            CafeTableRepository cafeTableRepository) {
        this.cafeTableRepository = cafeTableRepository;
    }

    public List<CafeTable> getAllTables() {
        return cafeTableRepository.findAll();
    }

    public CafeTable getByTableNumber(int tableNumber) {
        return cafeTableRepository
                .findByTableNumber(tableNumber)
                .orElseThrow(() ->
                        new RuntimeException("Table not found"));
    }
    public CafeTable updateTableStatus(Long id, boolean active) {

        CafeTable table = cafeTableRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Table not found"));

        table.setActive(active);

        return cafeTableRepository.save(table);
    }
}