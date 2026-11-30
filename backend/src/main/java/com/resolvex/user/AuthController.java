package com.resolvex.user;
import com.resolvex.common.Dto.*;import com.resolvex.security.JwtService;import com.resolvex.user.User.Role;import jakarta.validation.Valid;import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;import org.springframework.security.crypto.password.PasswordEncoder;import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/auth") @RequiredArgsConstructor
public class AuthController{
private final UserRepository users;private final PasswordEncoder enc;private final JwtService jwt;
@PostMapping("/register") public AuthResponse register(@Valid @RequestBody Register r){
 if(users.existsByEmail(r.email()))throw new IllegalArgumentException("Email already registered");
 User u=new User();u.setName(r.name());u.setEmail(r.email());u.setPassword(enc.encode(r.password()));u.setRole(Role.EMPLOYEE);u.setDepartment(r.department());users.save(u);
 return new AuthResponse(jwt.generate(u),UserView.from(u));}
@PostMapping("/login") public AuthResponse login(@Valid @RequestBody Login l){
 User u=users.findByEmail(l.email()).filter(x->x.isActive()&&enc.matches(l.password(),x.getPassword())).orElseThrow(()->new BadCredentialsException("bad"));
 return new AuthResponse(jwt.generate(u),UserView.from(u));}}
