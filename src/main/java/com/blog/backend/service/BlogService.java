package com.blog.backend.service;

import com.blog.backend.model.BlogPost;
import com.blog.backend.repository.BlogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BlogService {

    private final BlogRepository blogRepository;

    public BlogService(BlogRepository blogRepository) {
        this.blogRepository = blogRepository;
    }

    public List<BlogPost> findAll() {
        return blogRepository.findAll();
    }
}
