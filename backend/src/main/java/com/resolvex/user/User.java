package com.resolvex.user;
import jakarta.persistence.*;import lombok.*;
@Entity @Table(name="users") @Getter @Setter @NoArgsConstructor
public class User{
public enum Role{EMPLOYEE,AGENT,ADMIN}
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
private String name;@Column(unique=true) private String email;private String password;
@Enumerated(EnumType.STRING) private Role role;private String department;private boolean active=true;}
