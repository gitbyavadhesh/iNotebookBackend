const express = require('express');
const User = require('../models/User');
const router = express.Router();

router.post('/', (req, res) => {
  const user = new User(req.body);
  user.save()
    .then(savedUser => res.status(201).json(savedUser))
    


// create a user using: POST "/api/auth/". Don't require Auth
// router.get('/', (req, res)=> {
//  console.log(req.body);
//  const user = User(req.body);
//   User.save()
//  res.send(req.body);
// //  res.json(obj)
})

module.exports = router