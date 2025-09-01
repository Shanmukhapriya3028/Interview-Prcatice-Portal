// src/pages/ForumPage.jsx
import React, { useState } from "react";
import "../style.css";

const mockPosts = [
  // Example posts
  {
    id: 1,
    user: "Alice",
    category: "General",
    content: "I just completed my first ML project. Tips for beginners?",
    likes: 5,
    comments: 2,
  },
  {
    id: 2,
    user: "Bob",
    category: "Resume",
    content: "How to improve my resume for AI roles?",
    likes: 8,
    comments: 3,
  },
];

function ForumPage() {
  const [posts, setPosts] = useState(mockPosts);
  const [newPost, setNewPost] = useState("");

  const handlePost = () => {
    if (!newPost.trim()) return;
    const post = {
      id: posts.length + 1,
      user: "You",
      category: "General",
      content: newPost,
      likes: 0,
      comments: 0,
    };
    setPosts([post, ...posts]);
    setNewPost("");
  };

  return (
    <div className="forum-container">
      <h1 className="page-title">🌐 Peer Forum</h1>
      <p className="forum-description">
        Share your experience, tips, or questions with the community.
      </p>

      {/* New Post Input */}
      <div className="forum-new-post">
        <textarea
          placeholder="What's on your mind?"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          className="input"
          rows={3}
        />
        <button className="btn btn-primary" onClick={handlePost}>
          🚀 Post
        </button>
      </div>

      {/* Posts List */}
      <div className="forum-posts">
        {posts.length === 0 ? (
          <p className="no-posts">No posts yet. Start the discussion!</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="forum-post-card">
              <div className="post-header">
                <span className="post-user">{post.user}</span>
                <span className="post-category">{post.category}</span>
              </div>
              <p className="post-content">{post.content}</p>
              <div className="post-footer">
                <span>👍 {post.likes}</span>
                <span>💬 {post.comments} comments</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ForumPage;
