const express = require("express");
const { supabase } = require("../supabase");

const router = express.Router();

router.post("/", async (req, res) => {
  const { userId, guess, guessHash } = req.body;

  const { data: clues, error } = await supabase
    .from("clues")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1);

  if (error) return res.status(400).json({ error: error.message });

  const clue = clues[0];
  if (!clue) return res.status(400).json({ error: "No clue available" });

  if (guessHash === clue.answer_hash) {
    // Save winner
    await supabase.from("winners").insert([{ user_id: userId, clue_id: clue.id }]);
    return res.json({ correct: true, message: "🎉 Correct answer!" });
  } else {
    return res.json({ correct: false, message: "❌ Wrong guess" });
  }
});

module.exports = router;
