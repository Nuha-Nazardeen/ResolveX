package com.resolvex.ticket;
import com.resolvex.user.User;import org.springframework.data.jpa.repository.JpaRepository;import java.util.List;
public interface TicketRepository extends JpaRepository<Ticket,Long>{List<Ticket> findByRequesterOrderByIdDesc(User requester);List<Ticket> findAllByOrderByIdDesc();}
