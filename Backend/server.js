const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://localhost:27017/issuetracker') 
  .then(() => console.log("MongoDB connected successfully..."))
  .catch(err => console.error("Database connection failed:", err));

const Issueroute = require('./routes/issueRoute');
app.use('/api/issues', Issueroute);

app.listen(5000, () => console.log("Server is running on port 5000"));
