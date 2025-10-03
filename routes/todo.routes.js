import express from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} from "../controller/todo.controller.js";

const router = express.Router();

router.use(verifyJwt); // protect all routes

router.get("/", getTodos);
router.get("/:id", getTodoById);
router.post("/", createTodo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
