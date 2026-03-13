import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import { connectDB } from "./Config/ConnectDB.js";
import AuthRoutes from "./Router/AuthRouter.js";
import router from "./Router/AdminRouter.js";
import CourseRouter from "./Router/CoursesRouter.js";
import Assrouter from "./Router/AssignmentsRouter.js";
import Enrouter from "./Router/EnrollmentsRouter.js";

dotenv.config();
const app = express();
app.use(
  cors({
    origin: [
      "*",
      "https://lms-frontend-hyau.onrender.com/",
      "http://localhost:5173",
      "http://localhost:3000",
      "http://localhost:4173",
      "http://localhost:8081",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(cors());
app.use(express.json());
app.use(cookieParser());

//Connect DataBase
connectDB();

app.use("/api/auth", AuthRoutes);
app.use("/api/admin", router);
app.use("/api/teacher", CourseRouter);
app.use("/api/assignments", Assrouter);
app.use("/api/enroll", Enrouter);

app.get("/", (req, res) => {
  res.send("LMS Backend Running....");
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("Server Running ===============>", PORT, "PORT");
});
