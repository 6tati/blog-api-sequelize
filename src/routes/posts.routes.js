const express = require("express");

const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/posts.sequelize.controller");

const router = express.Router();

// GET all posts
router.get("/", getAllPosts);

// GET post by id
router.get("/:id", getPostById);

router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

module.exports = router;