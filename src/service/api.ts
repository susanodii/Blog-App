import type { Post, PostWithUser, User } from "../types/type";


const API_BASE = 'https://jsonplaceholder.typicode.com';

export const api = {
  
  async getPosts(): Promise<Post[]> {
    const response = await fetch(`${API_BASE}/posts`);
    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }
    return response.json();
  },

  
  async getPost(id: string): Promise<Post> {
    const response = await fetch(`${API_BASE}/posts/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch post');
    }
    return response.json();
  },

  
  async getUser(userId: number): Promise<User> {
    const response = await fetch(`${API_BASE}/users/${userId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return response.json();
  },

  
  async getPostWithUser(id: string): Promise<PostWithUser> {
    const post = await this.getPost(id);
    const user = await this.getUser(post.userId);
    return { ...post, user };
  },

  
  async getPostsWithUsers(): Promise<PostWithUser[]> {
    const posts = await this.getPosts();
    const users = await Promise.all(
      posts.map(post => this.getUser(post.userId).catch(() => null))
    );
    
    return posts.map((post, index) => ({
      ...post,
      user: users[index] || undefined
    }));
  }
};