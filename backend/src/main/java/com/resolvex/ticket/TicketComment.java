package com.resolvex.ticket;
import com.resolvex.user.User;import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="comments") @Getter @Setter @NoArgsConstructor
public class TicketComment{
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
@ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="ticket_id") private Ticket ticket;
@ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="user_id") private User user;
private String message;private LocalDateTime createdAt=LocalDateTime.now();
public TicketComment(Ticket t,User u,String m){ticket=t;user=u;message=m;}}
