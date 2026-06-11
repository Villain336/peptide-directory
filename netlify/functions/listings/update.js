require('dotenv').config();
const { queryOne } = require('../util/db');
const { respondWithError, respondWithSuccess, authenticate } = require('../util/auth');

exports.handler = async (event) => {
  if (event.httpMethod !== 'PATCH') {
    return respondWithError(405, 'Method not allowed');
  }

  try {
    const user = await authenticate(event.headers);
    if (!user) {
      return respondWithError(401, 'Unauthorized');
    }

    const id = event.path.split('/').pop();
    const { title, description, price } = JSON.parse(event.body || '{}');

    if (!id) {
      return respondWithError(400, 'Missing listing ID');
    }

    // Stub: verify ownership and update
    return respondWithSuccess({
      message: 'Listing updated',
      listing: { id, title, description, price },
    });
  } catch (e) {
    console.error('Update listing error:', e);
    return respondWithError(500, 'Internal server error');
  }
};
