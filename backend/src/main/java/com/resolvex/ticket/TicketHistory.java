package com.resolvex.ticket;
import com.resolvex.user.User;import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;
@Entity @Table(name="ticket_history") @Getter @Setter @NoArgsConstructor
public class TicketHistory{
@Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
@ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="ticket_id") private Ticket ticket;
@Enumerated(EnumType.STRING) private Ticket.Status status;
@ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="changed_by") private User changedBy;
private LocalDateTime changedAt=LocalDateTime.now();
public TicketHistory(Ticket t,Ticket.Status s,User by){ticket=t;status=s;changedBy=by;}}
