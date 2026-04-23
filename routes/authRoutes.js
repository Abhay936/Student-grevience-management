const router = require("express").Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await Student.findOne({ email });
    if (exist) return res.status(400).json({ msg: "Duplicate email" });

    const hash = await bcrypt.hash(password, 10);

    const user = new Student({ name, email, password: hash });
    await user.save();

    res.json({ msg: "Registered successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

//Login
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   const user = await Student.findOne({ email });
//   if (!user) return res.status(400).json({ msg: "Invalid login" });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).json({ msg: "Invalid login" });

//   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

//   res.json({ token });
// });

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("INPUT:", req.body);

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password required" });
    }

    const user = await Student.findOne({ email });

    if (!user) {
      console.log("❌ USER NOT FOUND");
      return res.status(400).json({ msg: "Invalid login" });
    }

    if (!user.password) {
      console.log("❌ PASSWORD NOT FOUND IN DB");
      return res.status(500).json({ msg: "Server error" });
    }

    console.log("DB PASSWORD:", user.password);

    const isMatch = await bcrypt.compare(password, user.password);

    console.log("MATCH:", isMatch);

    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid login" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secretkey"
    );

    res.json({ token });

  } catch (err) {
    console.log("🔥 ERROR:", err);   // 👈 full error print
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;