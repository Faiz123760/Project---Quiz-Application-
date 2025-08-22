let mongoose = require('mongoose')
require('dotenv').config()

const mongoURI = process.env.URI

mongoose.connect(mongoURI).then(() => {
    console.log("Mongo DB Connected...");
}).catch((err) => {
    console.log("MongoDB Connection Failed ", err);

})

module.exports = mongoose