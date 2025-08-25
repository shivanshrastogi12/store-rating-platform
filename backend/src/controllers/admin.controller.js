const db = require('../config/database');
const { hashPassword } = require('../utils/password');

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    // Get total users by role
    const usersResult = await db.query(`
      SELECT 
        COUNT(*) FILTER (WHERE role = 'user') as normal_users,
        COUNT(*) FILTER (WHERE role = 'store_owner') as store_owners,
        COUNT(*) FILTER (WHERE role = 'admin') as admins,
        COUNT(*) as total_users
      FROM users
    `);

    // Get stores statistics
    const storesResult = await db.query(`
      SELECT 
        COUNT(*) as total_stores,
        COUNT(owner_id) as assigned_stores,
        AVG(avg_rating) as overall_average_rating
      FROM (
        SELECT s.id, s.owner_id, AVG(r.rating) as avg_rating
        FROM stores s
        LEFT JOIN ratings r ON s.id = r.store_id
        GROUP BY s.id
      ) store_stats
    `);

    // Get ratings statistics
    const ratingsResult = await db.query(`
      SELECT 
        COUNT(*) as total_ratings,
        AVG(rating) as average_rating,
        COUNT(DISTINCT user_id) as users_who_rated,
        COUNT(DISTINCT store_id) as stores_rated
      FROM ratings
    `);

    // Get recent activity
    const recentRatings = await db.query(`
      SELECT 
        r.rating,
        r.created_at,
        u.name as user_name,
        s.name as store_name
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      JOIN stores s ON r.store_id = s.id
      ORDER BY r.created_at DESC
      LIMIT 5
    `);

    res.json({
      success: true,
      data: {
        users: {
          ...usersResult.rows[0],
          normal_users: parseInt(usersResult.rows[0].normal_users),
          store_owners: parseInt(usersResult.rows[0].store_owners),
          admins: parseInt(usersResult.rows[0].admins),
          total_users: parseInt(usersResult.rows[0].total_users)
        },
        stores: {
          ...storesResult.rows[0],
          total_stores: parseInt(storesResult.rows[0].total_stores),
          assigned_stores: parseInt(storesResult.rows[0].assigned_stores),
          overall_average_rating: parseFloat(storesResult.rows[0].overall_average_rating) || 0
        },
        ratings: {
          ...ratingsResult.rows[0],
          total_ratings: parseInt(ratingsResult.rows[0].total_ratings),
          average_rating: parseFloat(ratingsResult.rows[0].average_rating) || 0,
          users_who_rated: parseInt(ratingsResult.rows[0].users_who_rated),
          stores_rated: parseInt(ratingsResult.rows[0].stores_rated)
        },
        recentActivity: recentRatings.rows
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get dashboard statistics'
    });
  }
};

// Get all users with filtering
const getUsers = async (req, res) => {
  try {
    const {
      search = '',
      role = '',
      page = 1,
      limit = 10,
      sortBy = 'created_at',
      order = 'desc'
    } = req.query;

    const offset = (page - 1) * limit;
    const params = [];
    let paramIndex = 1;

    // Build query
    let query = `
      SELECT id, name, email, address, role, created_at
      FROM users
      WHERE 1=1
    `;

    // Add search filter
    if (search) {
      query += ` AND (name ILIKE $${paramIndex} OR email ILIKE $${paramIndex} OR address ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    // Add role filter
    if (role) {
      query += ` AND role = $${paramIndex}`;
      params.push(role);
      paramIndex++;
    }

    // Add sorting
    query += ` ORDER BY ${sortBy} ${order.toUpperCase()}`;

    // Add pagination
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    // Execute query
    const result = await db.query(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) FROM users WHERE 1=1';
    const countParams = [];
    paramIndex = 1;

    if (search) {
      countQuery += ` AND (name ILIKE $${paramIndex} OR email ILIKE $${paramIndex} OR address ILIKE $${paramIndex})`;
      countParams.push(`%${search}%`);
      paramIndex++;
    }

    if (role) {
      countQuery += ` AND role = $${paramIndex}`;
      countParams.push(role);
    }

    const countResult = await db.query(countQuery, countParams);
    const totalCount = parseInt(countResult.rows[0].count);

    res.json({
      success: true,
      data: {
        users: result.rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get users'
    });
  }
};

// Create new user
const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Check if email already exists
    const existingUser = await db.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const result = await db.query(
      `INSERT INTO users (name, email, password, address, role) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, name, email, address, role, created_at`,
      [name, email, hashedPassword, address, role]
    );

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create user'
    });
  }
};

// Create new store
const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    // If ownerId provided, verify it's a store owner
    if (ownerId) {
      const ownerResult = await db.query(
        'SELECT role FROM users WHERE id = $1',
        [ownerId]
      );

      if (ownerResult.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Owner not found'
        });
      }

      if (ownerResult.rows[0].role !== 'store_owner') {
        return res.status(400).json({
          success: false,
          message: 'User must be a store owner'
        });
      }
    }

    // Create store
    const result = await db.query(
      `INSERT INTO stores (name, email, address, owner_id) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [name, email, address, ownerId || null]
    );

    res.status(201).json({
      success: true,
      message: 'Store created successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create store'
    });
  }
};

// Get all stores for admin view
const getStoresAdmin = async (req, res) => {
  try {
    const {
      search = '',
      page = 1,
      limit = 10,
      sortBy = 'created_at',
      order = 'desc'
    } = req.query;

    const offset = (page - 1) * limit;

    // Build query
    let query = `
      SELECT 
        s.*,
        u.name as owner_name,
        u.email as owner_email,
        COALESCE(AVG(r.rating), 0) as average_rating,
        COUNT(DISTINCT r.id) as total_ratings
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON s.id = r.store_id
    `;

    const params = [];
    let paramIndex = 1;

    // Add search condition
    if (search) {
      query += ` WHERE s.name ILIKE $${paramIndex} OR s.address ILIKE $${paramIndex}`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    query += ` GROUP BY s.id, u.id`;

    // Add sorting
    const sortColumn = sortBy === 'rating' ? 'average_rating' : `s.${sortBy}`;
    query += ` ORDER BY ${sortColumn} ${order.toUpperCase()}`;

    // Add pagination
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    // Execute query
    const result = await db.query(query, params);

    // Get total count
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
          total_ratings: parseInt(store.total_ratings) || 0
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
    console.error('Get stores admin error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get stores'
    });
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  createUser,
  createStore,
  getStoresAdmin
};
