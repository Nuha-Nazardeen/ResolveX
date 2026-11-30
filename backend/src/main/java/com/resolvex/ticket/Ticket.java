package com.resolvex.ticket;
import com.resolvex.user.User;import jakarta.persistence.*;import lombok.*;import java.time.LocalDateTime;import java.util.*;
@Entity @Table(name="tickets") @Getter @Setter @NoArgsConstructor
public class Ticket{
public enum Status{OPEN,ASSIGNED,IN_PROGRESS,RESOLVED,CLOSED}
public enum Priority{LOW,MEDIUM,HIGH,CRITICAL}
@Id @GeneratedValue(strategy=GenerationType.SEQUENCE,generator="tk") @SequenceGenerator(name="tk",sequenceName="ticket_seq",allocationSize=1) private Long id;
private String title;@Column(columnDefinition="TEXT") private String description;
@Enumerated(EnumType.STRING) private Priority priority;@Enumerated(EnumType.STRING) private Status status;
private String category;private String department;
@ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="requester_id") private User requester;
@ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="agent_id") private User agent;
private LocalDateTime createdAt=LocalDateTime.now();private LocalDateTime slaDue;
@OneToMany(mappedBy="ticket",cascade=CascadeType.ALL) @OrderBy("id") private List<TicketComment> comments=new ArrayList<>();
@OneToMany(mappedBy="ticket",cascade=CascadeType.ALL) @OrderBy("id") private List<TicketHistory> history=new ArrayList<>();
public String getCode(){return "RX-"+id;}}
