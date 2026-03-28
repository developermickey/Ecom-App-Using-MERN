require("dotenv").config();
const express = require("express")
const app = express();
const PORT = process.env.PORT || 3001;






app.get("/", (req, res) => {
    req.send("Hello Duniya");
})

app.listen(PORT, () => {
    console.log(`Server is running on Port no ${PORT}`)
})