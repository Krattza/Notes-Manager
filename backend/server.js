// Import express and setup the server
const express = require("express");
const app = express();
const notesRoutes = require("./routes/notesRoutes.js");
const PORT = 8500;

const cors = require("cors");

const { connectDB } = require("./config.js/db.js");


app.get('/', (req, res)=> {
    res.send('Hello')
})
// Middleware (What is middleware?)
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// This is our very first api
app.use("/api/notes", notesRoutes);


// Production Grade application should start after the database is connected
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
