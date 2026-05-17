package com.blog.backend.controller;

import com.blog.backend.model.Comment;
import com.blog.backend.repository.CommentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
@CrossOrigin("*")
public class CommentController {

    private final CommentRepository commentRepo;

    public CommentController(CommentRepository commentRepo) {
        this.commentRepo = commentRepo;
    }

    @PostMapping
    public Comment addComment(@RequestBody Comment comment) {
        return commentRepo.save(comment);
    }

    @GetMapping
    public List<Comment> getComments() {
        return commentRepo.findAll();
    }
}
