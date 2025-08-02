const mongoose = require('mongoose');

const palcesSchema = mongoose.Schema({
    name:String,
    information:String,
    image:String

})

module.exports = mongoose.model('places',palcesSchema);