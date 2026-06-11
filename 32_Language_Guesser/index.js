const f = require("franc")
const langs = require("langs")

try {
    const code = f(process.argv[2])
    const language = langs.where("3", code).name
    console.log(`The text is written in ${language}`)
}
catch (e) {
    console.log("No language detected!!!")
    console.log("Please enter a valid language :(")
    console.log(e)
}