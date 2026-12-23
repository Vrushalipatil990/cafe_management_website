# Viorra Café Management System

A full-stack café management application developed using
Spring Boot, React and MySQL.

## Features

### Customer Module
- Dynamic product menu and shopping cart
- Pickup orders and table reservations
- Advance reservations with overlap prevention
- Guest order tracking and cancellation
- Automatic order status updates using REST API polling

### Admin Module
- Session-based authentication using Spring Security
- Dashboard for orders and reservations
- Product and table management
- Order status updates
- Cancellation request approval and rejection

## Tech Stack

- Frontend: React, Vite, JavaScript, CSS
- Backend: Java, Spring Boot, Spring Security
- Database: MySQL
- ORM: Spring Data JPA, Hibernate
- Build Tool: Maven
- Version Control: Git, GitHub

## Architecture

React → REST Controller → Service → Repository → MySQL

## Running Locally

1. Create the MySQL database `viorra_cafe`.
2. Configure DB_PASSWORD, ADMIN_USERNAME and ADMIN_PASSWORD
   as environment variables.
3. Start the Spring Boot backend using Maven Wrapper.
4. Run npm install and npm run dev inside frontend.

## Project Status

Functional portfolio MVP.

Automated testing, cloud image storage and production
deployment are future improvements.