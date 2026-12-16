package com.viorra.cafe.controller;

import com.viorra.cafe.entity.product;
import com.viorra.cafe.service.ProductService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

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