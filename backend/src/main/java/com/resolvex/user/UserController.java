package com.resolvex.user;
import com.resolvex.common.ActivityService;import com.resolvex.common.Dto.*;import jakarta.validation.Valid;import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;import org.springframework.security.crypto.password.PasswordEncoder;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api/users") @RequiredArgsConstructor
public class UserController{
private final UserRepository users;private final PasswordEncoder enc;private final ActivityService act;
@GetMapping @PreAuthorize("hasAnyRole('ADMIN','AGENT')") public List<UserView> all(){return users.findAll().stream().map(UserView::from).toList();}
/** Admin creates a user with the temporary password Welcome123. */
@PostMapping @PreAuthorize("hasRole('ADMIN')") public UserView create(@Valid @RequestBody CreateUser r,@AuthenticationPrincipal User me){
 if(users.existsByEmail(r.email()))throw new IllegalArgumentException("Email already registered");
 User u=new User();u.setName(r.name());u.setEmail(r.email());u.setRole(r.role());u.setDepartment(r.department());u.setPassword(enc.encode("Welcome123"));users.save(u);
 act.audit(me,"Created user "+r.email());return UserView.from(u);}
@PatchMapping("/{id}/active") @PreAuthorize("hasRole('ADMIN')") public UserView toggle(@PathVariable Long id,@AuthenticationPrincipal User me){
 User u=users.findById(id).orElseThrow(()->new NoSuchElementException("User not found"));
 if(u.getId().equals(me.getId()))throw new IllegalArgumentException("You cannot deactivate your own account");
 u.setActive(!u.isActive());act.audit(me,(u.isActive()?"Activated ":"Deactivated ")+u.getEmail());return UserView.from(users.save(u));}}
