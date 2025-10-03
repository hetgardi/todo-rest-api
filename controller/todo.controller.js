import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Todo } from "../models/todo.model.js";

const createTodo = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title || title.trim() === "") {
    throw new ApiError(400, "Title is required");
  }

  const todo = await Todo.create({
    title,
    description,
    completed: false,
    user: req.user._id, // attach owner
  });

  return res
    .status(201)
    .json(new ApiResponse(201, todo, "Todo created successfully"));
});

const getTodos = asyncHandler(async (req, res) => {
  const todos = await Todo.find({ user: req.user._id });
  return res
    .status(200)
    .json(new ApiResponse(200, todos, "Todos fetched successfully"));
});

const getTodoById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const todo = await Todo.findOne({ _id: id, user: req.user._id });
  if (!todo) {
    throw new ApiError(404, "Todo not found or not authorized");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, todo, "Todo fetched successfully"));
});

const updateTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;

  const todo = await Todo.findOneAndUpdate(
    { _id: id, user: req.user._id },
    { $set: { title, description, completed } },
    { new: true }
  );

  if (!todo) {
    throw new ApiError(404, "Todo not found or not authorized");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, todo, "Todo updated successfully"));
});

const deleteTodo = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const todo = await Todo.findOneAndDelete({ _id: id, user: req.user._id });
  if (!todo) {
    throw new ApiError(404, "Todo not found or not authorized");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Todo deleted successfully"));
});

export { createTodo, getTodos, getTodoById, updateTodo, deleteTodo };
