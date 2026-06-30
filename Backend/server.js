require("dotenv").config();

const express = require("express");
const cors = require("cors");

const summarizeRoute = require("./routes/summarizeRoute");
const quizRoute = require("./routes/quizRoute");
const mcqRoute = require("./routes/mcqRoute");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.use("/summarize", summarizeRoute);
app.use("/quiz", quizRoute);
app.use("/mcq", mcqRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});