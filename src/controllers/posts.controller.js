const pool = require("../config/db");

async function getAllPosts(req, res) {
  try {
    const [posts] = await pool.query(`
      SELECT 
        posts.id,
        posts.title,
        posts.content,
        posts.created_at,
        users.username AS author
      FROM posts
      JOIN users ON posts.user_id = users.id
      ORDER BY posts.created_at DESC
    `);

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getAllPosts,
};
async function getPostById(req, res) {
  try {
    const { id } = req.params;

    const [posts] = await pool.query(
      `
      SELECT 
        posts.id,
        posts.title,
        posts.content,
        posts.created_at,
        users.username AS author
      FROM posts
      JOIN users ON posts.user_id = users.id
      WHERE posts.id = ?
      `,
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(posts[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function createPost(req, res) {
  try {
    const { title, content, user_id } = req.body;

    if (!title || !content || !user_id) {
      return res.status(400).json({ message: "title, content and user_id are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)",
      [title, content, user_id]
    );

    res.status(201).json({
      message: "Post created successfully",
      postId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function updatePost(req, res) {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "title and content are required" });
    }

    const [result] = await pool.query(
      "UPDATE posts SET title = ?, content = ? WHERE id = ?",
      [title, content, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json({ message: "Post updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
async function deletePost(req, res) {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      "DELETE FROM posts WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.json({
      message: "Post deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};