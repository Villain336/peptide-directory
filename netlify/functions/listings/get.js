require('dotenv').config();
const { queryOne } = require('../util/db');
const { respondWithError, respondWithSuccess } = require('../util/auth');

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') {
    return respondWithError(405, 'Method not allowed');
  }

  try {
    const id = event.path.split('/').pop();

    if (!id) {
      return respondWithError(400, 'Missing listing ID');
    }

    // Stub: select listing
    // const listing = await queryOne('SELECT * FROM listings WHERE id = $1 AND status = $2', [id, 'approved']);

    return respondWithSuccess({
      listing: {
        id,
        title: 'Sample Listing',
        description: 'This is a sample listing (stub)',
        status: 'approved',
      },
    });
  } catch (e) {
    console.error('Get listing error:', e);
    return respondWithError(500, 'Internal server error');
  }
};
