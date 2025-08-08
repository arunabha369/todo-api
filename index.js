const express = require('express');
const app = express();

//Load config from env file
require('dotenv').config();
const PORT = process.env.PORT || 4000;

//Middleware to parse JSON request body
app.use(express.json());

// Import routes from TODO API
const todoRoutes = require('./routes/todos');
//Mount the todo api routes
app.use('/api/v1', todoRoutes);

//Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

//Connect to the database
const dbConnect = require('./config/database');
dbConnect();

//Deafult Route
app.get("/", (req, res) => {
    res.send(`<h1>Welcome to the Todo App</h1>`);
})
