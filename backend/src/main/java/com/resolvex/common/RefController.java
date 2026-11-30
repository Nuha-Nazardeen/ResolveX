package com.resolvex.common;
import com.resolvex.user.User;import lombok.RequiredArgsConstructor;import org.springframework.jdbc.core.JdbcTemplate;import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;import org.springframework.web.bind.annotation.*;import java.util.*;
/** Reference data (departments, categories, SLA), notifications and audit logs. */
@RestController @RequestMapping("/api") @RequiredArgsConstructor
public class RefController{
private final JdbcTemplate jdbc;private final ActivityService act;
@GetMapping("/departments") public List<Map<String,Object>> departments(){return jdbc.queryForList("select name,head from departments order by name");}
@GetMapping("/categories") public List<Map<String,Object>> categories(){return jdbc.queryForList("select name,description from categories order by name");}
@GetMapping("/sla") public List<Map<String,Object>> sla(){return jdbc.queryForList("select priority,response_minutes||' min' as response,resolution_minutes||' min' as resolution from sla_policies order by response_minutes");}
@GetMapping("/notifications") public List<Map<String,Object>> notifications(@AuthenticationPrincipal User me){
 return jdbc.queryForList("select id,message,to_char(created_at,'YYYY-MM-DD HH24:MI') as \"at\",is_read as \"read\" from notifications where user_id=? order by id desc limit 50",me.getId());}
@GetMapping("/audit") @PreAuthorize("hasRole('ADMIN')") public List<Map<String,Object>> audit(){
 return jdbc.queryForList("select to_char(a.created_at,'YYYY-MM-DD HH24:MI') as \"time\",u.name as \"user\",a.action from audit_logs a join users u on u.id=a.user_id order by a.id desc limit 100");}
@PostMapping("/departments") @PreAuthorize("hasRole('ADMIN')") public void addDepartment(@RequestBody Map<String,String> b,@AuthenticationPrincipal User me){
 jdbc.update("insert into departments(name,head) values(?,?)",name(b),b.get("head"));act.audit(me,"Created department "+name(b));}
@PostMapping("/categories") @PreAuthorize("hasRole('ADMIN')") public void addCategory(@RequestBody Map<String,String> b,@AuthenticationPrincipal User me){
 jdbc.update("insert into categories(name,description) values(?,?)",name(b),b.get("description"));act.audit(me,"Created category "+name(b));}
private String name(Map<String,String> b){String n=b.getOrDefault("name","").trim();if(n.isEmpty())throw new IllegalArgumentException("Name is required");return n;}}
