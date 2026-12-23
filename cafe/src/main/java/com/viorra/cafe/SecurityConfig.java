package com.viorra.cafe;

import jakarta.servlet.DispatcherType;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;

@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService userDetailsService(
            @Value("${ADMIN_USERNAME:admin}") String username,
            @Value("${ADMIN_PASSWORD}") String password,
            PasswordEncoder encoder) {

        return new InMemoryUserDetailsManager(
                User.withUsername(username)
                        .password(encoder.encode(password))
                        .roles("ADMIN")
                        .build()
        );
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        var matcher = PathPatternRequestMatcher.withDefaults();

        http
                .cors(Customizer.withDefaults())

                .csrf(csrf -> csrf.ignoringRequestMatchers(
                        matcher.matcher(HttpMethod.POST, "/api/orders"),
                        matcher.matcher(HttpMethod.POST, "/api/reservations"),
                        matcher.matcher(HttpMethod.PATCH,
                                "/api/orders/{id}/track/cancel")
                ))


                .authorizeHttpRequests(auth -> auth

                        .dispatcherTypeMatchers(DispatcherType.ERROR)
                        .permitAll()

                        .requestMatchers(HttpMethod.GET,
                                "/api/products",
                                "/api/auth/csrf")
                        .permitAll()

                        .requestMatchers(HttpMethod.POST,
                                "/api/orders",
                                "/api/reservations",
                                "/api/auth/login")
                        .permitAll()

                        .requestMatchers(HttpMethod.PATCH,
                                "/api/orders/{id}/track/cancel")
                        .permitAll()

                        .requestMatchers("/api/**")
                        .hasRole("ADMIN")

                        .anyRequest()
                        .denyAll()
                )

                .formLogin(form -> form
                        .loginPage("/admin/login")
                        .loginProcessingUrl("/api/auth/login")
                        .successHandler((req, res, auth) ->
                                res.setStatus(204))
                        .failureHandler((req, res, ex) ->
                                res.setStatus(401))
                )

                .logout(logout -> logout
                        .logoutUrl("/api/auth/logout")
                        .invalidateHttpSession(true)
                        .deleteCookies("JSESSIONID")
                        .logoutSuccessHandler((req, res, auth) ->
                                res.setStatus(204))
                )

                .requestCache(cache -> cache.disable())

                .exceptionHandling(exception -> exception
                        .authenticationEntryPoint(
                                new HttpStatusEntryPoint(
                                        HttpStatus.UNAUTHORIZED))
                );

        return http.build();
    }
}