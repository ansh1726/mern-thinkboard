import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import rateLimiter from "./middleware/rateLimiter.js";
import path from "path";

dotenv.config();

const app = express();
const Port = Number(process.env.PORT) || 5001;
const __dirname = path.resolve();

 // middleware
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );
}



app.use(express.json());
app.use(rateLimiter);


connectDB();
app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}


app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});
//mongodb+srv://anshchaudhary1726_db_user:GGwUcbr2WsW7vuL3@cluster0.cwx64up.mongodb.net/?appName=Cluster0