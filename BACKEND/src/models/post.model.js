const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    image : String,
    caption : String
})

const PostModel = mongoose.model('PostModel', postSchema);

module.exports = PostModel