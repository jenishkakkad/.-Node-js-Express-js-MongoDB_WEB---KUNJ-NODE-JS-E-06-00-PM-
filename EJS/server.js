const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));




app.get('/', (req, res) => {
    res.render("form");
});

app.post("/bill", (req, res) => {
    const {number} = req.body;

    res.render("home", { number });
})


app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`)
});