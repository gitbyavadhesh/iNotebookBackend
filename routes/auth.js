const express = require("express");
const User = require("../models/User");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fetchuser = require("../middleware/fetchuser");
const { body, validationResult } = require("express-validator");
const JWT_SECRET = "ramherry123234545454ggggtttyy";

//  Route 1: create a user using: POST "/api/auth/createuser". no login require
router.post(
  "/createuser",
  [
    body("name", "Enter a valid Name").isLength({ min: 3 }),
    body("email", "Enter a valid Email").isEmail(),
    body("password", "Password must be at least 5 characters").isLength({
      min: 5,
    }),
  ],
  async (req, res) => {
    // if there are errors, return bad request and the errors
    const result = validationResult(req);
    if (!result.isEmpty()) {
      return res.send(`Hello, ${req.query.person || "Guest"}!`);
    }
    // check whether the user with this email exists alredy
    try {
      const user = await User.findOne({ email: req.body.email });
      if (user) {
        return res
          .status(400)
          .json({ error: "sorry a user with this email is already exist" });
      }
      const salt = await bcrypt.genSalt(10);
      const secPass = await bcrypt.hash(req.body.password, salt);
      // create a new user
      await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secPass,
      });
      const data = {
        user: {
          id: user.id,
        },
      };
      const authtoken = jwt.sign(data, JWT_SECRET);
      //  res.json({authtoken})

      return res.status(201).json({ authtoken, user });

      //  res.json(user)
    } catch (err) {
      console.error(err.message); // 💥 Add logging for debugging
      return res.status(500).json({ error: "Internal Server Error" });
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
  }
);

// Route 2: authantication a user using: POST "/api/auth/login". no login require

router.post(
  "/login",
  [
    body("email", "Enter a valid Email").isEmail(),
    body("password", "Password cannot br blank").exists(),
  ],
  async (req, res) => {
    // if there are errors, return bad request and the errors
    const result = validationResult(req);
    if (!result.isEmpty()) {
      return res.send(`Hello, ${req.query.person || "Guest"}!`);
    }

    const { email, password } = req.body;
    try {
      let user = await User.findOne({ email });
      console.log("User found:", user);
      if (!user) {
        return res
          .status(400)
          .json({ error: "please try to logn with correct credentials" });
      }
      const passwordCompare = await bcrypt.compare(password, user.password);
      if (!passwordCompare) {
        return res
          .status(400)
          .json({ error: "please try to logn with correct credentials" });
      }
      const data = {
        user: {
          id: user.id,
        },
      };

      const authtoken = jwt.sign(data, JWT_SECRET);
      res.json({ authtoken });
    } catch (error) {
      console.error(error.message); // 💥 Add logging for debugging
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

// Route 3: get loggiedin user details using: POST "/api/auth/getuser".login require

router.post("/getuser", fetchuser, async (req, res) => {
    try {
      const userId = req.user.id;
      const user = await User.findById(userId).select("-password");
      res.send(user);
    } catch (error) {
      console.error(error.message); // 💥 Add logging for debugging
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

module.exports = router;
