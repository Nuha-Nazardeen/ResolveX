package com.resolvex.common;
import com.resolvex.user.User;import lombok.RequiredArgsConstructor;import org.springframework.jdbc.core.JdbcTemplate;import org.springframework.stereotype.Service;
/** Writes audit log entries and user notifications. */
@Service @RequiredArgsConstructor
public class ActivityService{private final JdbcTemplate jdbc;
public void audit(User u,String action){jdbc.update("insert into audit_logs(user_id,action) values(?,?)",u.getId(),action);}
public void notify(User u,String msg){jdbc.update("insert into notifications(user_id,message) values(?,?)",u.getId(),msg);}}
