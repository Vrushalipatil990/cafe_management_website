package com.viorra.cafe.controller;

import com.viorra.cafe.dto.ProductAvailabilityRequest;
import com.viorra.cafe.entity.product;
import com.viorra.cafe.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    @PutMapping("/{id}")
    public product updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody product updatedProduct) {

        return productService.updateProduct(id, updatedProduct);
    }

    @PatchMapping("/{id}/availability")
    public product updateAvailability(
            @PathVariable Long id,
            @Valid @RequestBody ProductAvailabilityRequest request) {

        return productService.updateAvailability(
                id, request.available());
    }

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<product> getAllProducts() {
        return productService.getAllProducts();
    }

    @PostMapping
    public product addProduct(@RequestBody product product) {
        return productService.addProduct(product);
    }
}