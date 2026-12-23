package com.viorra.cafe.service;

import com.viorra.cafe.entity.product;
import com.viorra.cafe.repository.ProductRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<product> getAllProducts() {
        return productRepository.findAll();
    }

    public product addProduct(product product) {
        return productRepository.save(product);
    }
    public product updateProduct(Long id, product updatedProduct) {

        product existingProduct = productRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Product not found"));

        existingProduct.setName(updatedProduct.getName());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setCategory(updatedProduct.getCategory());
        existingProduct.setImageUrl(updatedProduct.getImageUrl());
        existingProduct.setAvailable(updatedProduct.isAvailable());

        return productRepository.save(existingProduct);
    }

    public product updateAvailability(Long id, boolean available) {

        product existingProduct = productRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Product not found"));

        existingProduct.setAvailable(available);

        return productRepository.save(existingProduct);
    }

}