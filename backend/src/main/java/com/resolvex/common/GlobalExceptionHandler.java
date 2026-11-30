package com.resolvex.common;
import org.springframework.dao.DataIntegrityViolationException;import org.springframework.http.*;import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.MethodArgumentNotValidException;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestControllerAdvice
public class GlobalExceptionHandler{
private ResponseEntity<Map<String,String>> r(HttpStatus s,String m){return ResponseEntity.status(s).body(Map.of("message",m));}
@ExceptionHandler(MethodArgumentNotValidException.class) ResponseEntity<Map<String,String>> valid(MethodArgumentNotValidException e){var f=e.getBindingResult().getFieldError();return r(HttpStatus.BAD_REQUEST,f==null?"Invalid request":f.getField()+": "+f.getDefaultMessage());}
@ExceptionHandler({IllegalArgumentException.class,IllegalStateException.class,HttpMessageNotReadableException.class}) ResponseEntity<Map<String,String>> bad(Exception e){return r(HttpStatus.BAD_REQUEST,e instanceof HttpMessageNotReadableException?"Malformed request body":e.getMessage());}
@ExceptionHandler(NoSuchElementException.class) ResponseEntity<Map<String,String>> nf(Exception e){return r(HttpStatus.NOT_FOUND,e.getMessage());}
@ExceptionHandler(AccessDeniedException.class) ResponseEntity<Map<String,String>> denied(Exception e){return r(HttpStatus.FORBIDDEN,"You do not have permission to do this");}
@ExceptionHandler(AuthenticationException.class) ResponseEntity<Map<String,String>> auth(Exception e){return r(HttpStatus.UNAUTHORIZED,"Invalid email or password");}
@ExceptionHandler(DataIntegrityViolationException.class) ResponseEntity<Map<String,String>> dup(Exception e){return r(HttpStatus.CONFLICT,"Duplicate or invalid value");}}
