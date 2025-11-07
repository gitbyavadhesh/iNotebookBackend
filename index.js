const connectTOMongo = require('./db');
const express = require('express')
connectTOMongo();

const app = express()
const port = 3000

// available routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/notes', require('./routes/notes'))
 

// app.get('/api/v1/login', (req, res) => {
//   res.send('Hello login!')
// })


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})