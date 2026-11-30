package com.resolvex.ticket;
import com.resolvex.common.ActivityService;import com.resolvex.common.Dto.*;import com.resolvex.ticket.Ticket.Status;import com.resolvex.user.User;import com.resolvex.user.User.Role;import com.resolvex.user.UserRepository;
import lombok.RequiredArgsConstructor;import org.springframework.jdbc.core.JdbcTemplate;import org.springframework.security.access.AccessDeniedException;import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;import java.util.*;import java.util.stream.Collectors;
/** Business rules for the ticket workflow: OPEN > ASSIGNED > IN_PROGRESS > RESOLVED > CLOSED. */
@Service @RequiredArgsConstructor
public class TicketService{
private final TicketRepository repo;private final UserRepository users;private final JdbcTemplate jdbc;private final ActivityService act;
private static final Map<Status,Set<Status>> NEXT=Map.of(Status.OPEN,Set.of(),Status.ASSIGNED,Set.of(Status.IN_PROGRESS),Status.IN_PROGRESS,Set.of(Status.RESOLVED),Status.RESOLVED,Set.of(Status.CLOSED,Status.IN_PROGRESS),Status.CLOSED,Set.of());

@Transactional(readOnly=true) public List<TicketView> list(User me){
 var l=me.getRole()==Role.EMPLOYEE?repo.findByRequesterOrderByIdDesc(me):repo.findAllByOrderByIdDesc();return l.stream().map(TicketView::from).toList();}
@Transactional(readOnly=true) public TicketView get(String code,User me){return TicketView.from(load(code,me));}
@Transactional(readOnly=true) public Map<String,Long> stats(User me){return list(me).stream().collect(Collectors.groupingBy(t->t.status().name(),Collectors.counting()));}

@Transactional public TicketView create(TicketRequest r,User me){
 Ticket t=new Ticket();t.setTitle(r.title());t.setDescription(r.description());t.setCategory(r.category());t.setDepartment(r.department());t.setPriority(r.priority());t.setRequester(me);t.setStatus(Status.OPEN);
 Integer mins=jdbc.queryForObject("select resolution_minutes from sla_policies where priority=?",Integer.class,r.priority().name());
 t.setSlaDue(LocalDateTime.now().plusMinutes(mins==null?1440:mins));
 t.getHistory().add(new TicketHistory(t,Status.OPEN,me));
 repo.save(t);act.audit(me,"Created "+t.getCode());return TicketView.from(t);}

@Transactional public TicketView assign(String code,Long agentId,User me){
 Ticket t=load(code,me);
 if(t.getStatus()!=Status.OPEN&&t.getStatus()!=Status.ASSIGNED)throw new IllegalStateException("Only OPEN or ASSIGNED tickets can be assigned");
 User a=users.findById(agentId).filter(u->u.getRole()==Role.AGENT&&u.isActive()).orElseThrow(()->new IllegalArgumentException("Select an active support agent"));
 t.setAgent(a);move(t,Status.ASSIGNED,me);
 act.notify(a,"You were assigned "+t.getCode());act.notify(t.getRequester(),a.getName()+" was assigned to "+t.getCode());act.audit(me,"Assigned "+t.getCode()+" to "+a.getName());
 return TicketView.from(t);}

@Transactional public TicketView setStatus(String code,Status to,User me){
 Ticket t=load(code,me);Status cur=t.getStatus();
 if(!NEXT.get(cur).contains(to))throw new IllegalStateException("Cannot move a ticket from "+cur+" to "+to);
 if(cur==Status.RESOLVED){if(!t.getRequester().getId().equals(me.getId()))throw new AccessDeniedException("Only the requester can close or reopen");}
 else if(me.getRole()==Role.EMPLOYEE||(me.getRole()==Role.AGENT&&(t.getAgent()==null||!t.getAgent().getId().equals(me.getId()))))throw new AccessDeniedException("Only the assigned agent or an admin can do this");
 move(t,to,me);
 if(!t.getRequester().getId().equals(me.getId()))act.notify(t.getRequester(),t.getCode()+" is now "+to.name().replace('_',' '));
 act.audit(me,t.getCode()+" "+cur+" > "+to);return TicketView.from(t);}

@Transactional public TicketView comment(String code,String msg,User me){
 Ticket t=load(code,me);t.getComments().add(new TicketComment(t,me,msg));
 User other=me.getId().equals(t.getRequester().getId())?t.getAgent():t.getRequester();
 if(other!=null)act.notify(other,me.getName()+" commented on "+t.getCode());return TicketView.from(t);}

private void move(Ticket t,Status s,User by){t.setStatus(s);t.getHistory().add(new TicketHistory(t,s,by));}
private Ticket load(String code,User me){
 Ticket t=repo.findById(Long.parseLong(code.replaceAll("\\D",""))).orElseThrow(()->new NoSuchElementException("Ticket not found"));
 if(me.getRole()==Role.EMPLOYEE&&!t.getRequester().getId().equals(me.getId()))throw new AccessDeniedException("Not your ticket");return t;}}
