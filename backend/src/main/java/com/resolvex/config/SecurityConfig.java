package com.resolvex.config;
import com.resolvex.security.JwtFilter;import org.springframework.context.annotation.*;import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
@Configuration @EnableMethodSecurity
public class SecurityConfig{
@Bean PasswordEncoder passwordEncoder(){return new BCryptPasswordEncoder();}
@Bean SecurityFilterChain chain(HttpSecurity http,JwtFilter jwt)throws Exception{
return http.csrf(c->c.disable()).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
.authorizeHttpRequests(a->a.requestMatchers("/api/auth/**","/v3/api-docs/**","/swagger-ui/**","/swagger-ui.html").permitAll().anyRequest().authenticated())
.exceptionHandling(e->e.authenticationEntryPoint((q,r,x)->r.sendError(401)))
.addFilterBefore(jwt,UsernamePasswordAuthenticationFilter.class).build();}}
