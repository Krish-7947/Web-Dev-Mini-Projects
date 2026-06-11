const express = require("express")
const app = express()
const path = require("path")

const data = [
    {
        username: "I_am_cat",
        comment: "Meow...Meow"
    },
    {
        username: "I_am_dog",
        comment: "Woof...Woof"
    },
    {
        username: "Tanmay_Bhhat",
        comment: "Yo yo yo welcome to the episode"
    },
    {
        username: "Krish",
        comment: "Hello!!!!!!!!!!!"
    }
]

app.listen(3000)
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get("/comments", (req, res) => {
    res.render("allComments", { x: data })
})

app.get('/comments/new', (req, res) => {
    res.render("new")
})

app.post("/comments", (req, res) => {
    data.push({ username: req.body.username, comment: req.body.comment })
    res.render("allComments", { x: data })
})