const express = require('express')
const PostModel = require('./models/post.model')
const multer = require('multer')
const uploadFile = require('./services/storage.services')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
// we are using multer middleware so that the server can read files(images, vidoes.. etc)
const upload = multer({ storage: multer.memoryStorage() })

// we need to use multer on a specific api/route to specify what the api can read
app.post('/api/create-post', upload.single("image"), async (req, res) => {

  // the function that is used to store images on the imagekit and it return image url
  const result = await uploadFile(req.file.buffer);  
  
  console.log(result);

  // saving the image url and caption in the database
  const post = await PostModel.create({
    image: result.url,
    caption: req.body.caption
  })

  
})

// get route to send data from backend to frontend
app.get('/api/post', async (req, res)=>{

    const post = await PostModel.find().limit(20)

   res.send(post)
})


module.exports = app