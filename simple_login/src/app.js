// src/app.js
const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Hardcoded credentials (for this exercise)
const USER = {
  email: 'test@example.com',
  password: 'password123'
};

let failedAttempts = 0;
let lockUntil = null;

const LOCK_DURATION_MS = 5 * 60 * 1000; // 5 minutes
const MAX_FAILED_ATTEMPTS = 3;

function resetState() {
  failedAttempts = 0;
  lockUntil = null;
}

app.post('/login', (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  if (lockUntil && Date.now() < lockUntil) {
    const remainingSec = Math.ceil((lockUntil - Date.now()) / 1000);
    return res.status(423).json({ error: 'Account locked', retry_after_seconds: remainingSec });
  }

  if (typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  }

  if (email === USER.email && password === USER.password) {
    resetState();
    return res.status(200).json({ success: true, redirect: '/dashboard' });
  } else {
    failedAttempts++;
    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      lockUntil = Date.now() + LOCK_DURATION_MS;
      return res.status(423).json({ error: 'Account locked for 5 minutes.' });
    }
    return res.status(401).json({ error: 'Invalid credentials.' });
  }
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'Dashboard.html'));
});

module.exports = { app, resetState };
