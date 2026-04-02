import express, {Request, Response} from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./src/routes/auth.routes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const posts = [
    {
        "postId": 1,
        "userId": 101,
        "timeStamp": "2024-06-01T10:00:00Z",
        "title": "First Post",
        "content": "This is the content of the first post.",
        "media": "image1.jpg",
        "likes": 10,
        "comments": 2,
        "privacy": 0
    },
    {
        "postId": 2,
        "userId": 102,
        "timeStamp": "2024-08-01T10:00:00Z",
        "title": "Second Post",
        "content": "This is the content of the second post.",
        "media": "image1.jpg",
        "likes": 15,
        "comments": 3,
        "privacy": 2
    },
    {
        "postId": 3,
        "userId": 101,
        "timeStamp": "2024-06-01T10:00:00Z",
        "title": "My Pets",
        "content": "Sharing some pictures of my lovely pets.",
        "media": "image1.jpg",
        "likes": 10,
        "comments": 2,
        "privacy": 1
    }
]

app.get("/", (Request, Response) => {
  Response.status(200).json({ message: "Welcome to the BlogProject API!" });
});

app.get("/health", (Request, Response) => {
  Response.status(200).json({ message: "BlogProject running!" });
});

app.get("/feed/get", (Request, Response) => {
  Response
    .status(200)
    .json({ message: "Feed fetched successfully!", data: posts, success: true });
});

app.use("/auth", authRoutes);


export default app;
