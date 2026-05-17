import axios from "axios";

const API_URL = "http://localhost:8080/api/blogs";

export const getBlogs = () => {

    return axios.get(API_URL);
};

export const createBlog = (blogData) => {

    return axios.post(API_URL, blogData);
};