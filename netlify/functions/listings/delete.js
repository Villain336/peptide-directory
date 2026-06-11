require('dotenv').config();
const { queryOne } = require('../util/db');
const { respondWithError, respondWithSuccess, authenticate } = require('../util/auth');

exports.handler = async (event) => {
  if (event.httpMethod !== 'DELETE') {
    return respondWithError(405, 'Method not allowed');
  }

  try {
    const user = await authenticate(event.headers);
    if (!user) {
      return respondWithError(401, 'Unauthorized');
    }

    const id = event.path.split('/').pop();

    if (!id) {
      return respondWithError(400, 'Missing listing ID');
    }

    // Stub: verify ownership and delete
    return respondWithSuccess({
      message: 'Listing deleted',
    });
  } catch (e) {
    console.error('Delete listing error:', e);
    return respondWithError(500, 'Internal server error');
  }
};
