const mongoose = require("mongoose")

mongoose.connect('mongodb://127.0.0.1:27017/farmStand')
    .then(() => {
        console.log("Mongo connection successful!!")
    })
    .catch(e => {
        console.log("Mongo connection error !!!")
        console.log(e)
    })

const Product = require('./models/product')

Product.deleteMany({})
    .then(() => console.log("All Deleted!!"))

const seedProducts = [
    {
        name: 'Grape',
        price: 1.99,
        category: 'fruit'
    },
    {
        name: 'Fairy Eggplant',
        price: 1.00,
        category: 'vegetable'
    },
    {
        name: 'Organic Goddess Melon',
        price: 4.99,
        category: 'fruit'
    },
    {
        name: 'Organic Mini Seedless Watermelon',
        price: 3.99,
        category: 'fruit'
    },
    {
        name: 'Organic Celery',
        price: 1.50,
        category: 'vegetable'
    },
    {
        name: 'Chocolate Whole Milk',
        price: 2.69,
        category: 'dairy'
    }
];

Product.insertMany(seedProducts)
    .then(() => console.log("All inserted!!"))