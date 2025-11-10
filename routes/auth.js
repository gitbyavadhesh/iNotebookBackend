const express = require('express');
const User = require('../models/User');
const router = express.Router();
const { body, validationResult } = require('express-validator');

router.post('/',[
  body('name', 'Enter a valid Name').isLength({ min: 3 }),
  body('email', 'Enter a valid Email').isEmail(),
  body('password', 'Password must be at least 5 characters').isLength({ min: 5 }),
], async (req, res) => {
 const result = validationResult(req);
  // if (!result.isEmpty()) {
  //   return res.send(`Hello, ${req.query.person || "Guest"}!`);
  // }
  try {
   const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
  });
   return res.status(201).json(user);
  } catch (err) {
    console.error(err.message); // 💥 Add logging for debugging
    return res.status(500).json({ error: 'Internal Server Error' });
  }


  // const user = new User(req.body);
  // user.save()
  //   .then(savedUser => res.status(201).json(savedUser))
    


// create a user using: POST "/api/auth/". Don't require Auth
// router.get('/', (req, res)=> {
//  console.log(req.body);
//  const user = User(req.body);
//   User.save()
//  res.send(req.body);
// //  res.json(obj)
})

module.exports = router