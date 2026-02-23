const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let workers = []; // Temporary in-memory storage

app.post("/register", (req, res) => {
    const { name, skills } = req.body;

    if (!name || !skills) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newWorker = { name, skills };
    workers.push(newWorker);

    res.json({ message: "Worker registered successfully!" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});