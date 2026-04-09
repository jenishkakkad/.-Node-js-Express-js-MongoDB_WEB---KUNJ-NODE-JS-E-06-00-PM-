const express = require('express');
const cors = require('cors');
const mongoose = require("mongoose")
const app = express();
app.use(express.json());
app.use(cors());
const userModel = require('./models/User');

mongoose.connect("mongodb://127.0.0.1:27017/Logindatabase", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});



app.post('/add', (req, res) => {
    const { name ,surname } = req.body;
    console.log(name,surname);
    res.json({ message: `User ${name} ${surname} added successfully!` });
});



app.listen(8080, () => {
    console.log('Server is running on port 8080');
});
