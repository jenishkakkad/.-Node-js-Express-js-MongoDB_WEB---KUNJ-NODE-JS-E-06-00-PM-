const http = require("http")

const app = http.createServer((req,res) => {
    res.end("hello")
})

app.listen(8080,() => {
    console.log("Server is running port on 8080")
})