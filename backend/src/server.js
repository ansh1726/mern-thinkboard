import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const Port = Number(process.env.PORT) || 5001;

 app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );



app.use(express.json());
app.use(rateLimiter);


connectDB();
app.use("/api/notes", notesRoutes);


app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});
//mongodb+srv://anshchaudhary1726_db_user:GGwUcbr2WsW7vuL3@cluster0.cwx64up.mongodb.net/?appName=Cluster0