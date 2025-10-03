import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  changeCurrentPassword,
  getCurrentUser,
  updateAccountDetails,
} from "../controller/user.controller.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router();

// Public routes
router.post("/signup", registerUser);
router.post("/login", loginUser);
router.post("/refresh-token", refreshAccessToken);

// Protected routes
router.post("/logout", verifyJwt, logoutUser);
router.post("/change-password", verifyJwt, changeCurrentPassword);
router.get("/current-user", verifyJwt, getCurrentUser);
router.patch("/update-account", verifyJwt, updateAccountDetails);

export default router;
