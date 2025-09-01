const express = require("express");
const { supabase } = require("../supabase");

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Signup successful!", user: data.user });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: error.message });

  res.json({
    message: "Login successful!",
    user: data.user,
    session: data.session,
  });
});

router.post("/me", async (req, res) => {
  const { access_token } = req.body;

  const { data, error } = await supabase.auth.getUser(access_token);

  if (error) return res.status(400).json({ error: error.message });
  res.json({ user: data.user });
});

module.exports = router;
