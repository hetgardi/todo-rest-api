import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const verifyJwt = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.accessToken ||
    (req.headers["authorization"] &&
      req.headers["authorization"].startsWith("Bearer ") &&
      req.headers["authorization"].split(" ")[1]);

  if (!token) {
    throw new ApiError(401, "Unauthorized request - no token provided");
  }

  // Verify token
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  } catch (err) {
    throw new ApiError(401, "Invalid or expired access token");
  }

  // Find user (omit sensitive fields)
  const user = await User.findById(decoded?._id).select(
    "-password -refreshToken"
  );
  if (!user) {
    throw new ApiError(401, "User not found or token invalid");
  }

  req.user = user; // attach user to request
  next();
});
