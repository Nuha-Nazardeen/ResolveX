package com.resolvex.ticket;
import com.resolvex.common.ActivityService;import com.resolvex.ticket.Ticket.Status;import com.resolvex.user.User;import com.resolvex.user.User.Role;import com.resolvex.user.UserRepository;
import org.junit.jupiter.api.Test;import org.junit.jupiter.api.extension.ExtendWith;import org.mockito.*;import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.jdbc.core.JdbcTemplate;import org.springframework.security.access.AccessDeniedException;import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;import static org.mockito.Mockito.when;
@ExtendWith(MockitoExtension.class)
class TicketServiceTest{
@Mock TicketRepository repo;@Mock UserRepository users;@Mock JdbcTemplate jdbc;@Mock ActivityService act;@InjectMocks TicketService svc;
User user(long id,Role r){User u=new User();u.setId(id);u.setName("U"+id);u.setRole(r);return u;}
void ticket(Status s,User req,User agent){Ticket t=new Ticket();t.setId(1001L);t.setTitle("Laptop");t.setStatus(s);t.setRequester(req);t.setAgent(agent);when(repo.findById(1001L)).thenReturn(Optional.of(t));}
@Test void requesterClosesResolvedTicket(){var req=user(1,Role.EMPLOYEE);ticket(Status.RESOLVED,req,user(2,Role.AGENT));
 assertEquals(Status.CLOSED,svc.setStatus("RX-1001",Status.CLOSED,req).status());}
@Test void workflowStepsCannotBeSkipped(){ticket(Status.OPEN,user(1,Role.EMPLOYEE),null);
 assertThrows(IllegalStateException.class,()->svc.setStatus("RX-1001",Status.RESOLVED,user(3,Role.ADMIN)));}
@Test void onlyAssignedAgentCanStartWork(){ticket(Status.ASSIGNED,user(1,Role.EMPLOYEE),user(2,Role.AGENT));
 assertThrows(AccessDeniedException.class,()->svc.setStatus("RX-1001",Status.IN_PROGRESS,user(9,Role.AGENT)));}
@Test void employeeCannotSeeAnotherUsersTicket(){ticket(Status.OPEN,user(1,Role.EMPLOYEE),null);
 assertThrows(AccessDeniedException.class,()->svc.get("RX-1001",user(5,Role.EMPLOYEE)));}}
