const express = require("express")
const app = express()
const path = require("path")
const mongoose = require("mongoose")
const methodoverride = require('method-override')

app.listen(3000)
mongoose.connect('mongodb://127.0.0.1:27017/farmStand')
    .then(() => {
        console.log("Mongo connection successful!!")
    })
    .catch(e => {
        console.log("Mongo connection error !!!")
        console.log(e)
    })

app.set('view engine', 'ejs')
app.set("views", path.join(__dirname, "views"))

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(methodoverride('_method'))

const Product = require('./models/product')

// All Products
app.get('/products', async (req, res) => {
    const c = req.query.c
    if (c) {
        const products = await Product.find({ category: c })
        res.render('products/index', { products, category: c })
    }
    else {
        const products = await Product.find({})
        res.render("products/index", { products, category: 'All' })
    }
})

// Form for adding new product
app.get('/products/new', (req, res) => {
    res.render('products/newproduct')
})

// Details of product
app.get('/products/:id', async (req, res) => {
    const p = await Product.findById(req.params.id)
    res.render('products/detail.ejs', { p })
})


// Adding product in the database
app.post('/products', async (req, res) => {
    const P = new Product(req.body)
    await P.save()
    res.redirect(`/products/${P._id}`)
})

app.get('/products/update/:id', async (req, res) => {
    const p = await Product.findById(req.params.id)
    res.render('products/update', { p })
})

app.put('/products/:id', async (req, res) => {
    const updatedp = await Product.findOneAndUpdate({ _id: req.params.id }, req.body, { runValidators: true, new: true })
    res.redirect(`/products/${updatedp._id}`)
})

app.delete('/products/:id', async (req, res) => {
    await Product.findOneAndDelete({ _id: req.params.id })
    res.redirect('/products')
})