import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// middlewares
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// routes import
import authRouter from "./routes/user.routes.js";
import todoRouter from "./routes/todo.routes.js";
import healthcheckRouter from "./routes/healthcheck.routes.js";

// routes declaration
app.use("/api/auth", authRouter);
app.use("/api/todos", todoRouter);
app.use("/api/healthcheck", healthcheckRouter);

export { app };


// http://localhost:8000/api/auth/signup
// http://localhost:8000/api/auth/login
// http://localhost:8000/api/todos

// Example:
// POST http://localhost:8000/api/auth/signup
// GET  http://localhost:8000/api/todos

// export app

// import express from "express"
// import cors from "cors"
// import cookieParser from "cookie-parser"

// const app = express()

// app.use(cors({
//     origin: process.env.CORS_ORIGIN,
//     credentials: true
// }))

// app.use(express.json({limit: "16kb"}))
// app.use(express.urlencoded({extended: true, limit: "16kb"}))
// app.use(express.static("public"))
// app.use(cookieParser())

// //routes import
// import userRouter from './routes/user.routes.js'
// import healthcheckRouter from "./routes/healthcheck.routes.js"
// import todo  from "./routes/todo.routes.js";

// //routes declaration
// app.use("/api/v1/healthcheck", healthcheckRouter)
// app.use("/api/v1/users", userRouter)
// app.use("/api/v1/todos", todoRouter)

// // http://localhost:8000/api/v1/users/register

// export { app }
