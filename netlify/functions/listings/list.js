require('dotenv').config();
const { queryMany } = require('../util/db');
const { respondWithError, respondWithSuccess } = require('../util/auth');

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') {
    return respondWithError(405, 'Method not allowed');
  }

  try {
    const searchParams = new URLSearchParams(event.rawQuery || '');
    const category = searchParams.get('category') || null;
    const status = searchParams.get('status') || 'approved';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = (page - 1) * limit;

    // Build query
    let query = 'SELECT id, title, description, category, type, price, quantity, unit, images_urls, status, created_at FROM listings WHERE status = $1';
    const params = [status];

    if (category) {
      query += ` AND category = $${params.length + 1}`;
      params.push(category);
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const listings = await queryMany(query, params);

    return respondWithSuccess({
      listings,
      page,
      limit,
      total: listings.length,
    });
  } catch (e) {
    console.error('List listings error:', e);
    return respondWithError(500, 'Internal server error');
  }
};
