const express = require("express");
const { supabase } = require("../supabase");

const router = express.Router();

// Get today’s clue
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("clues")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    if (!data || data.length === 0) {
      return res.json({ clue: null, message: "No clue available yet." });
    }

    return res.json({ clue: data[0].text });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error fetching clue" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { text, answerHash } = req.body;

    if (!text || !answerHash) {
      return res.status(400).json({ error: "text and answerHash are required" });
    }

    const { data, error } = await supabase
      .from("clues")
      .insert([{ text, answer_hash: answerHash }])
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.json({ clue: data[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error inserting clue" });
  }
});

module.exports = router;
