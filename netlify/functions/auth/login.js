require('dotenv').config();
const { queryOne } = require('../util/db');
const { comparePassword, createToken, respondWithError, respondWithSuccess } = require('../util/auth');
const { validateEmail, validateRequired } = require('../util/validators');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return respondWithError(405, 'Method not allowed');
  }

  try {
    const { email, password } = JSON.parse(event.body || '{}');

    if (!validateRequired(email, password)) {
      return respondWithError(400, 'Missing required fields: email, password');
    }

    if (!validateEmail(email)) {
      return respondWithError(400, 'Invalid email format');
    }

    // Stub: lookup user and verify password
    // For now, always return success token
    const token = createToken('temp-user-' + Date.now(), 'user');

    return respondWithSuccess({
      message: 'Login successful',
      user: { id: 'temp-user', email },
      token,
    });
  } catch (e) {
    console.error('Login error:', e);
    return respondWithError(500, 'Internal server error');
  }
};
