const express = require("express");

const router = express.Router();

const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} = require("../controllers/taskController");

// /stats must be declared BEFORE /:id
router.get("/stats", getTaskStats); // GET /stats → getTaskStats

router.get("/", getAllTasks); // GET / → getAllTasks
router.post("/", createTask); // POST / → createTask
router.get("/:id", getTaskById); // GET /:id → getTaskById
router.patch("/:id", updateTask); // PATCH /:id → updateTask
router.delete("/:id", deleteTask); // DELETE /:id → deleteTask
router.put("/:id", updateTask); // PUT /:id → updateTask

module.exports = router;
