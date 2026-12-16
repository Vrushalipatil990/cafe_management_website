package com.viorra.cafe.repository;
import com.viorra.cafe.entity.product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface ProductRepository
    extends JpaRepository<product,Long>{


}
