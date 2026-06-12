const express = require("express")
const app = express()
const path = require("path")
const { v4: uuid } = require("uuid");
const methodOverride = require("method-override")

let data = [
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

app.use(methodOverride('_method'))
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

app.get("/comments/update/:id", (req, res) => {
    const idcode = req.params.id
    const commentObj = data.find(c => c.id === idcode)
    res.render("updateForm", { x: commentObj })
})

app.patch("/comments/:id", (req, res) => {
    const idcode = req.params.id
    const commentObj = data.find(c => c.id === idcode)
    commentObj.comment = req.body.newcomment
    res.redirect("/comments")
})

app.post("/comments", (req, res) => {
    data.push({ username: req.body.username, comment: req.body.comment, id: uuid() })
    res.redirect("/comments")
})

app.delete("/comments/:id", (req, res) => {
    const idcode = req.params.id
    data = data.filter(c => c.id !== idcode)
    res.redirect("/comments")
})