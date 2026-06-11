const express = require("express")
const app = express()
const path = require("path")
const { v4: uuid } = require("uuid");

const data = [
    {
        id: uuid(),
        username: "I_am_cat",
        comment: "Meow...Meow"
    },
    {
        id: uuid(),
        username: "I_am_dog",
        comment: "Woof...Woof"
    },
    {
        id: uuid(),
        username: "Tanmay_Bhhat",
        comment: "Yo yo yo welcome to the episode"
    },
    {
        id: uuid(),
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

app.get('/comments/:idcode', (req, res) => {
    const hello = data.find(el => el.id === req.params.idcode)
    res.render("details", { hello })
})

app.post("/comments", (req, res) => {
    data.push({ username: req.body.username, comment: req.body.comment, id: uuid() })
    res.redirect("/comments")
})