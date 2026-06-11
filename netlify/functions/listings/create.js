require('dotenv').config();
const { queryOne } = require('../util/db');
const { respondWithError, respondWithSuccess, authenticate } = require('../util/auth');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return respondWithError(405, 'Method not allowed');
  }

  try {
    const user = await authenticate(event.headers);
    if (!user) {
      return respondWithError(401, 'Unauthorized');
    }

    const { title, description, category, type, price, quantity, unit } = JSON.parse(event.body || '{}');

    if (!title || !category) {
      return respondWithError(400, 'Missing required fields: title, category');
    }

    // Stub: insert listing (will need real DB call)
    const listingId = 'temp-' + Date.now();

    return respondWithSuccess({
      message: 'Listing created (pending approval)',
      listing: {
        id: listingId,
        seller_id: user.userId,
        title,
        category,
        status: 'pending',
        created_at: new Date().toISOString(),
      },
    }, 201);
  } catch (e) {
    console.error('Create listing error:', e);
    return respondWithError(500, 'Internal server error');
  }
};
