package com.resolvex.common;
import com.resolvex.ticket.Ticket;import com.resolvex.ticket.Ticket.*;import com.resolvex.user.User;import com.resolvex.user.User.Role;
import jakarta.validation.constraints.*;import java.time.LocalDateTime;import java.time.format.DateTimeFormatter;import java.util.List;
/** Request/response objects. Responses match the shapes the React frontend expects. */
public final class Dto{private Dto(){}
static final DateTimeFormatter F=DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");
static String f(LocalDateTime d){return d==null?null:d.format(F);}
public record Login(@Email @NotBlank String email,@NotBlank String password){}
public record Register(@NotBlank String name,@Email @NotBlank String email,@Size(min=8,message="must be at least 8 characters") String password,@NotBlank String department){}
public record CreateUser(@NotBlank String name,@Email @NotBlank String email,@NotNull Role role,@NotBlank String department){}
public record UserView(Long id,String name,String email,Role role,String department,boolean active){
 public static UserView from(User u){return new UserView(u.getId(),u.getName(),u.getEmail(),u.getRole(),u.getDepartment(),u.isActive());}}
public record AuthResponse(String token,UserView user){}
public record TicketRequest(@NotBlank @Size(min=5,max=200) String title,@NotBlank String description,@NotBlank String category,@NotNull Priority priority,@NotBlank String department){}
public record StatusRequest(@NotNull Status status){}
public record AssignRequest(@NotNull Long agentId){}
public record CommentRequest(@NotBlank String message){}
public record CommentView(Long id,String user,String message,String at){}
public record HistoryView(Status status,String at,String by){}
public record TicketView(String id,String title,String description,String category,Priority priority,Status status,String department,String requester,String agent,String createdAt,String slaDue,List<CommentView> comments,List<HistoryView> history){
 public static TicketView from(Ticket t){return new TicketView(t.getCode(),t.getTitle(),t.getDescription(),t.getCategory(),t.getPriority(),t.getStatus(),t.getDepartment(),t.getRequester().getName(),
  t.getAgent()==null?null:t.getAgent().getName(),f(t.getCreatedAt()),f(t.getSlaDue()),
  t.getComments().stream().map(c->new CommentView(c.getId(),c.getUser().getName(),c.getMessage(),f(c.getCreatedAt()))).toList(),
  t.getHistory().stream().map(h->new HistoryView(h.getStatus(),f(h.getChangedAt()),h.getChangedBy().getName())).toList());}}}
