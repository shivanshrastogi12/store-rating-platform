const db = require('../config/database');

// Get all stores with pagination, search, and user's rating
const getStores = async (req, res) => {
  try {
    const userId = req.user?.id;
    const {
      search = '',
      page = 1,
      limit = 10,
      sortBy = 'name',
      order = 'asc'
    } = req.query;

    const offset = (page - 1) * limit;

    // Build query
    let query = `
      SELECT 
        s.id,
        s.name,
        s.email,
        s.address,
        s.created_at,
        COALESCE(AVG(r.rating), 0) as average_rating,
        COUNT(DISTINCT r.id) as total_ratings
    `;

    if (userId) {
      query += `, MAX(CASE WHEN r.user_id = $1 THEN r.rating END) as user_rating`;
    }

    query += `
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
    `;

    // Add search condition
    const params = [];
    let paramIndex = userId ? 2 : 1;

    if (userId) {
      params.push(userId);
    }

    if (search) {
      query += ` WHERE (s.name ILIKE $${paramIndex} OR s.address ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    query += ` GROUP BY s.id`;

    // Add sorting
    const sortColumn = sortBy === 'rating' ? 'average_rating' : `s.${sortBy}`;
    query += ` ORDER BY ${sortColumn} ${order.toUpperCase()}`;

    // Add pagination
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    // Execute query
    const result = await db.query(query, params);

    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) FROM stores';
    const countParams = [];
    
    if (search) {
      countQuery += ' WHERE name ILIKE $1 OR address ILIKE $1';
      countParams.push(`%${search}%`);
    }

    const countResult = await db.query(countQuery, countParams);
    const totalCount = parseInt(countResult.rows[0].count);

    res.json({
      success: true,
      data: {
        stores: result.rows.map(store => ({
          ...store,
          average_rating: parseFloat(store.average_rating) || 0,
          total_ratings: parseInt(store.total_ratings) || 0,
          user_rating: store.user_rating ? parseInt(store.user_rating) : null
        })),
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get stores'
    });
  }
};

// Get single store details
const getStore = async (req, res) => {
  try {
    const storeId = req.params.id;
    const userId = req.user?.id;

    // Get store details with ratings
    const storeQuery = `
      SELECT 
        s.*,
        u.name as owner_name,
        u.email as owner_email,
        COALESCE(AVG(r.rating), 0) as average_rating,
        COUNT(DISTINCT r.id) as total_ratings
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.id = $1
      GROUP BY s.id, u.id
    `;

    const storeResult = await db.query(storeQuery, [storeId]);

    if (storeResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    const store = storeResult.rows[0];

    // Get user's rating if authenticated
    let userRating = null;
    if (userId) {
      const ratingResult = await db.query(
        'SELECT rating FROM ratings WHERE store_id = $1 AND user_id = $2',
        [storeId, userId]
      );
      userRating = ratingResult.rows[0]?.rating || null;
    }

    res.json({
      success: true,
      data: {
        ...store,
        average_rating: parseFloat(store.average_rating) || 0,
        total_ratings: parseInt(store.total_ratings) || 0,
        user_rating: userRating
      }
    });
  } catch (error) {
    console.error('Get store error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get store details'
    });
  }
};

// Rate a store
const rateStore = async (req, res) => {
  try {
    const userId = req.user.id;
    const storeId = req.params.storeId;
    const { rating } = req.body;

    // Check if store exists
    const storeResult = await db.query(
      'SELECT id FROM stores WHERE id = $1',
      [storeId]
    );

    if (storeResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    // Insert or update rating
    const result = await db.query(
      `INSERT INTO ratings (user_id, store_id, rating) 
       VALUES ($1, $2, $3) 
       ON CONFLICT (user_id, store_id) 
       DO UPDATE SET rating = $3, updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [userId, storeId, rating]
    );

    // Get updated average rating
    const avgResult = await db.query(
      'SELECT AVG(rating) as average_rating, COUNT(*) as total_ratings FROM ratings WHERE store_id = $1',
      [storeId]
    );

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      data: {
        rating: result.rows[0],
        store: {
          average_rating: parseFloat(avgResult.rows[0].average_rating) || 0,
          total_ratings: parseInt(avgResult.rows[0].total_ratings) || 0
        }
      }
    });
  } catch (error) {
    console.error('Rate store error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit rating'
    });
  }
};

module.exports = {
  getStores,
  getStore,
  rateStore
};
