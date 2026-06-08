import express from "express";
import axios from "axios";
import { start } from "node:repl";

const app = express();
const port = 3000;

const startAPI_URL = "https://dog.ceo/api/breed/";
const endAPI_URL = "/images/random";

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/search", async (req, res) => {
  const breed = req.body.breed.toLowerCase();
  try {
    const response = await axios.get(startAPI_URL + breed + endAPI_URL);
    res.render("index.ejs", { image: response.data.message });
  } catch (error) {
    res.render("index.ejs", { error: "Breed not found." });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
