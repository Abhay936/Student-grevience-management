const router = require("express").Router();
const Grievance = require("../models/Grievance");
const auth = require("../middleware/auth");

// CREATE
router.post("/", auth, async (req, res) => {
  const data = new Grievance(req.body);
  await data.save();
  res.json(data);
});

// SEARCH (🔥 पहले आना चाहिए)
router.get("/search", auth, async (req, res) => {
  try {
    const { title } = req.query;

    console.log("SEARCH:", title);

    if (!title || title.trim() === "") {
      const all = await Grievance.find();
      return res.json(all);
    }

    const data = await Grievance.find({
      title: { $regex: title, $options: "i" }
    });

    res.json(data);

  } catch (err) {
    console.log("🔥 SEARCH ERROR:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET ALL
router.get("/", auth, async (req, res) => {
  const data = await Grievance.find();
  res.json(data);
});

// GET BY ID
router.get("/:id", auth, async (req, res) => {
  const data = await Grievance.findById(req.params.id);
  res.json(data);
});

// UPDATE
router.put("/:id", auth, async (req, res) => {
  const data = await Grievance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;