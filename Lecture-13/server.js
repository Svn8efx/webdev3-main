const express = require("express");
const app = express();
const studentRoutes = require("./routes/studentRoutes.js");
const PORT = 3000;

app.use(express.json()); // it handles the json data coming from the client

app.use("/api/students", studentRoutes);

app.listen(PORT, () => console.log("Server is running on port, 3000"));