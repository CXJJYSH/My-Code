import express from "express";
import { inputCleaner, inputValidator } from "./middleware";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

app.get("/", (req, res) => {
    res.redirect("/form");
})

app.get("/form", (req, res) => {
    res.sendFile(process.cwd() + "/public/index.html");
})

app.post("/submit", inputCleaner, inputValidator, (req, res) => {
    res.send(`Username: ${req.body.username}, Comment: ${req.body.comment}`);
})