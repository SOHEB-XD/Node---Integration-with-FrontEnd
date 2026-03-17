const {ImageKit} = require('@imagekit/nodejs')
require('dotenv').config();

// giving the privatekey so that imagekit can know who is saving the data and on which account the data should be saved
const imagekit = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY   
})
// function that take image as a parameter and store them on imagekit
async function uploadFile(buffer) {
    
    const result = await imagekit.files.upload({
        file : buffer.toString("base64"),
        fileName : 'image.jpg'
    }) 

    return result
}

module.exports = uploadFile