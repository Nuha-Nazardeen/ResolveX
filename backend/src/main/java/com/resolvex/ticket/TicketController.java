package com.resolvex.ticket;
import com.resolvex.common.Dto.*;import com.resolvex.user.User;import jakarta.validation.Valid;import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.security.core.annotation.AuthenticationPrincipal;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestController @RequestMapping("/api") @RequiredArgsConstructor
public class TicketController{
private final TicketService s;
@PostMapping("/tickets") @ResponseStatus(HttpStatus.CREATED) public TicketView create(@Valid @RequestBody TicketRequest r,@AuthenticationPrincipal User me){return s.create(r,me);}
@GetMapping("/tickets") public List<TicketView> list(@AuthenticationPrincipal User me){return s.list(me);}
@GetMapping("/tickets/{id}") public TicketView get(@PathVariable String id,@AuthenticationPrincipal User me){return s.get(id,me);}
@PatchMapping("/tickets/{id}/status") public TicketView status(@PathVariable String id,@Valid @RequestBody StatusRequest r,@AuthenticationPrincipal User me){return s.setStatus(id,r.status(),me);}
@PostMapping("/tickets/{id}/assign") @PreAuthorize("hasRole('ADMIN')") public TicketView assign(@PathVariable String id,@Valid @RequestBody AssignRequest r,@AuthenticationPrincipal User me){return s.assign(id,r.agentId(),me);}
@PostMapping("/tickets/{id}/comments") @ResponseStatus(HttpStatus.CREATED) public TicketView comment(@PathVariable String id,@Valid @RequestBody CommentRequest r,@AuthenticationPrincipal User me){return s.comment(id,r.message(),me);}
@GetMapping("/dashboard/stats") public Map<String,Long> stats(@AuthenticationPrincipal User me){return s.stats(me);}}
