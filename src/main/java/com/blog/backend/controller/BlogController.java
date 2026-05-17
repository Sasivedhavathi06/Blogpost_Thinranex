package com.blog.backend.controller;

import com.blog.backend.model.BlogPost;
import com.blog.backend.repository.BlogPostRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blogs")
@CrossOrigin("*")

public class BlogController {

    private final BlogPostRepository blogRepo;

    public BlogController(BlogPostRepository blogRepo) {
        this.blogRepo = blogRepo;
    }

    @PostMapping
    public BlogPost createBlog(@RequestBody BlogPost blog) {

        return blogRepo.save(blog);
    }

    @GetMapping
    public List<BlogPost> getAllBlogs() {

        return blogRepo.findAll();
    }
}