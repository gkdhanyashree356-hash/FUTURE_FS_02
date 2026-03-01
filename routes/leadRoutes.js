const express = require("express");
const router = express.Router();
const Lead = require("../models/lead");

// ✅ Get All Leads
router.get("/", async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});

// Create Lead
router.post("/", async (req, res) => {
  const lead = new Lead(req.body);
  await lead.save();
  res.json(lead);
});

// Get Single Lead
router.get("/:id", async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  res.json(lead);
});

// Update
router.put("/:id", async (req, res) => {
  const updated = await Lead.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// Delete
router.delete("/:id", async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;