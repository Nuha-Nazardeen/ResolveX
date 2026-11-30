package com.resolvex.config;
import com.resolvex.user.*;import com.resolvex.user.User.Role;import lombok.RequiredArgsConstructor;import org.springframework.boot.CommandLineRunner;import org.springframework.security.crypto.password.PasswordEncoder;import org.springframework.stereotype.Component;
/** Creates demo users (password demo123) on first start. Remove for production. */
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner{
private final UserRepository users;private final PasswordEncoder enc;
@Override public void run(String... args){if(users.count()>0)return;
Object[][] d={{"Nimal Perera","employee@rx.com",Role.EMPLOYEE,"Finance"},{"Anu Kumar","agent@rx.com",Role.AGENT,"IT Support"},{"Sara Admin","admin@rx.com",Role.ADMIN,"IT Support"},{"Ravi Silva","ravi@rx.com",Role.AGENT,"IT Support"},{"Maya Fernando","maya@rx.com",Role.EMPLOYEE,"HR"}};
for(Object[] r:d){User u=new User();u.setName((String)r[0]);u.setEmail((String)r[1]);u.setRole((Role)r[2]);u.setDepartment((String)r[3]);u.setPassword(enc.encode("demo123"));users.save(u);}}}
