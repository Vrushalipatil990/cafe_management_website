package com.viorra.cafe.controller;

import com.viorra.cafe.dto.TableActiveRequest;
import com.viorra.cafe.service.CafeTableService;
import com.viorra.cafe.entity.CafeTable;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tables")
public class CafeTableController {

    private final CafeTableService cafeTableService;

    public CafeTableController(
            CafeTableService cafeTableService) {
        this.cafeTableService = cafeTableService;
    }

    @GetMapping
    public List<CafeTable> getAllTables() {
        return cafeTableService.getAllTables();
    }

    @GetMapping("/{tableNumber}")
    public CafeTable getByTableNumber(
            @PathVariable int tableNumber) {
        return cafeTableService.getByTableNumber(tableNumber);
    }
    @PatchMapping("/{id}/active")
    public CafeTable updateTableStatus(
            @PathVariable Long id,
            @Valid @RequestBody TableActiveRequest request) {

        return cafeTableService.updateTableStatus(
                id, request.active());
    }
}