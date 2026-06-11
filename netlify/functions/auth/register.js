require('dotenv').config();
const { queryOne } = require('../util/db');
const { hashPassword, createToken, respondWithError, respondWithSuccess } = require('../util/auth');
const { validateEmail, validatePassword, validateRequired } = require('../util/validators');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return respondWithError(405, 'Method not allowed');
  }

  try {
    const { email, password, name } = JSON.parse(event.body || '{}');

    if (!validateRequired(email, password, name)) {
      return respondWithError(400, 'Missing required fields: email, password, name');
    }

    if (!validateEmail(email)) {
      return respondWithError(400, 'Invalid email format');
    }

    if (!validatePassword(password)) {
      return respondWithError(400, 'Password must be at least 6 characters');
    }

    // Check if user already exists
    const existing = await queryOne('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
    if (existing) {
      return respondWithError(409, 'User already exists with this email');
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Insert user (stub - will need DB schema loaded)
    // For now, just return success token
    const userId = 'temp-' + Date.now();
    const token = createToken(userId, 'user');

    return respondWithSuccess({
      message: 'User registered successfully',
      user: { id: userId, email, name },
      token,
    }, 201);
  } catch (e) {
    console.error('Register error:', e);
    return respondWithError(500, 'Internal server error');
  }
};
