const db = require('../config/database');

// Get store owner dashboard
const getDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // Get stores owned by this user
    const storesResult = await db.query(
      `SELECT 
        s.id,
        s.name,
        s.email,
        s.address,
        s.created_at,
        COALESCE(AVG(r.rating), 0) as average_rating,
        COUNT(DISTINCT r.id) as total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.owner_id = $1
      GROUP BY s.id`,
      [ownerId]
    );

    if (storesResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No stores found for this owner'
      });
    }

    const stores = storesResult.rows.map(store => ({
      ...store,
      average_rating: parseFloat(store.average_rating) || 0,
      total_ratings: parseInt(store.total_ratings) || 0
    }));

    // Get detailed ratings for each store
    const storeIds = stores.map(s => s.id);
    const ratingsResult = await db.query(
      `SELECT 
        r.id,
        r.rating,
        r.store_id,
        r.created_at,
        r.updated_at,
        u.id as user_id,
        u.name as user_name,
        u.email as user_email
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ANY($1)
      ORDER BY r.created_at DESC`,
      [storeIds]
    );

    // Group ratings by store
    const ratingsByStore = {};
    ratingsResult.rows.forEach(rating => {
      if (!ratingsByStore[rating.store_id]) {
        ratingsByStore[rating.store_id] = [];
      }
      ratingsByStore[rating.store_id].push({
        id: rating.id,
        rating: rating.rating,
        created_at: rating.created_at,
        updated_at: rating.updated_at,
        user: {
          id: rating.user_id,
          name: rating.user_name,
          email: rating.user_email
        }
      });
    });

    // Get rating distribution for each store
    const distributionResult = await db.query(
      `SELECT 
        store_id,
        rating,
        COUNT(*) as count
      FROM ratings
      WHERE store_id = ANY($1)
      GROUP BY store_id, rating
      ORDER BY store_id, rating`,
      [storeIds]
    );

    // Process distribution data
    const distributionByStore = {};
    distributionResult.rows.forEach(row => {
      if (!distributionByStore[row.store_id]) {
        distributionByStore[row.store_id] = {
          1: 0,
          2: 0,
          3: 0,
          4: 0,
          5: 0
        };
      }
      distributionByStore[row.store_id][row.rating] = parseInt(row.count);
    });

    // Combine all data
    const dashboardData = stores.map(store => ({
      ...store,
      ratings: ratingsByStore[store.id] || [],
      ratingDistribution: distributionByStore[store.id] || {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0
      }
    }));

    res.json({
      success: true,
      data: {
        stores: dashboardData,
        summary: {
          totalStores: stores.length,
          totalRatings: stores.reduce((sum, s) => sum + s.total_ratings, 0),
          averageRating: stores.reduce((sum, s) => sum + s.average_rating, 0) / stores.length || 0
        }
      }
    });
  } catch (error) {
    console.error('Owner dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get dashboard data'
    });
  }
};

// Get ratings for a specific store owned by the user
const getStoreRatings = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const storeId = req.params.storeId;

    // Verify ownership
    const ownershipResult = await db.query(
      'SELECT id FROM stores WHERE id = $1 AND owner_id = $2',
      [storeId, ownerId]
    );

    if (ownershipResult.rows.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'You do not own this store'
      });
    }

    // Get ratings with user details
    const ratingsResult = await db.query(
      `SELECT 
        r.id,
        r.rating,
        r.created_at,
        r.updated_at,
        u.id as user_id,
        u.name as user_name,
        u.email as user_email,
        u.address as user_address
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = $1
      ORDER BY r.created_at DESC`,
      [storeId]
    );

    // Get statistics
    const statsResult = await db.query(
      `SELECT 
        AVG(rating) as average_rating,
        COUNT(*) as total_ratings,
        MIN(rating) as min_rating,
        MAX(rating) as max_rating
      FROM ratings
      WHERE store_id = $1`,
      [storeId]
    );

    res.json({
      success: true,
      data: {
        ratings: ratingsResult.rows.map(row => ({
          id: row.id,
          rating: row.rating,
          created_at: row.created_at,
          updated_at: row.updated_at,
          user: {
            id: row.user_id,
            name: row.user_name,
            email: row.user_email,
            address: row.user_address
          }
        })),
        statistics: {
          average_rating: parseFloat(statsResult.rows[0].average_rating) || 0,
          total_ratings: parseInt(statsResult.rows[0].total_ratings) || 0,
          min_rating: parseInt(statsResult.rows[0].min_rating) || 0,
          max_rating: parseInt(statsResult.rows[0].max_rating) || 0
        }
      }
    });
  } catch (error) {
    console.error('Get store ratings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get store ratings'
    });
  }
};

module.exports = {
  getDashboard,
  getStoreRatings
};
