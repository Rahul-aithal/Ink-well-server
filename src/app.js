import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
    cors({
        origin: process.env.CORS_ORIGN,
        credentials: true,
    })
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: false, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
// Express 5 leaves req.body undefined when a request has no body; keep the
// Express 4 behaviour so controllers that destructure req.body still work
app.use((req, res, next) => {
    if (req.body === undefined) req.body = {};
    next();
});

//Routes

app.get("/api/healthcheck", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is running"
    });
});

import userRouter from "./routes/user.routes.js";
import storyRouter from "./routes/story.routes.js";

//Routes declartion
app.use("/api", userRouter);
app.use("/api", storyRouter);

export { app };
