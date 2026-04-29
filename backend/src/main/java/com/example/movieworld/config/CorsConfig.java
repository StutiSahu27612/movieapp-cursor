package com.example.movieworld.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        CorsConfiguration config = new CorsConfiguration();

        // Allow all origins (for development)
        // In production, specify your frontend URL
        // Spring Boot 3.x: use addAllowedOriginPattern instead of addAllowedOrigin for
        // wildcards
        config.addAllowedOriginPattern("*");
        config.addAllowedHeader("*");
        // List methods explicitly — wildcard "*" can omit PUT/DELETE in some preflight responses
        for (HttpMethod m : new HttpMethod[] {
                HttpMethod.GET,
                HttpMethod.POST,
                HttpMethod.PUT,
                HttpMethod.PATCH,
                HttpMethod.DELETE,
                HttpMethod.OPTIONS,
                HttpMethod.HEAD
        }) {
            config.addAllowedMethod(m.name());
        }

        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
}
