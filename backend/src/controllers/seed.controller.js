const db = require('../config/database');
const { hashPassword } = require('../utils/password');

const seedDatabase = async (req, res) => {
  // Only allow in development mode
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({
      success: false,
      message: 'Seeding is not allowed in production'
    });
  }

  try {
    // Clear existing data
    await db.query('DELETE FROM ratings');
    await db.query('DELETE FROM stores');
    await db.query('DELETE FROM users');

    // Reset sequences
    await db.query("ALTER SEQUENCE users_id_seq RESTART WITH 1");
    await db.query("ALTER SEQUENCE stores_id_seq RESTART WITH 1");
    await db.query("ALTER SEQUENCE ratings_id_seq RESTART WITH 1");

    // Hash password for all users
    const defaultPassword = await hashPassword('Password123!');

    // Create admin user
    const adminResult = await db.query(
      `INSERT INTO users (name, email, password, address, role) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id`,
      ['Administrator Account', 'admin@storerating.com', defaultPassword, '123 Admin Street, Admin City', 'admin']
    );
    const adminId = adminResult.rows[0].id;

    // Create normal users
    const userIds = [];
    const users = [
      { name: 'John Doe Regular User', email: 'john@example.com', address: '456 Main St, Springfield' },
      { name: 'Jane Smith Customer', email: 'jane@example.com', address: '789 Oak Ave, Riverside' },
      { name: 'Robert Johnson User', email: 'robert@example.com', address: '321 Pine Rd, Hillside' },
      { name: 'Maria Garcia Shopper', email: 'maria@example.com', address: '654 Elm St, Downtown' },
      { name: 'William Brown Client', email: 'william@example.com', address: '987 Maple Dr, Uptown' }
    ];

    for (const user of users) {
      const result = await db.query(
        `INSERT INTO users (name, email, password, address, role) 
         VALUES ($1, $2, $3, $4, 'user') 
         RETURNING id`,
        [user.name, user.email, defaultPassword, user.address]
      );
      userIds.push(result.rows[0].id);
    }

    // Create store owners
    const ownerIds = [];
    const owners = [
      { name: 'Store Owner Alice Lee', email: 'alice@storeowner.com', address: '111 Business Blvd, Commerce City' },
      { name: 'Store Owner Bob Wilson', email: 'bob@storeowner.com', address: '222 Enterprise Ave, Trade Town' }
    ];

    for (const owner of owners) {
      const result = await db.query(
        `INSERT INTO users (name, email, password, address, role) 
         VALUES ($1, $2, $3, $4, 'store_owner') 
         RETURNING id`,
        [owner.name, owner.email, defaultPassword, owner.address]
      );
      ownerIds.push(result.rows[0].id);
    }

    // Create stores
    const storeIds = [];
    const stores = [
      { name: 'Electronics Superstore', email: 'contact@electronicsstore.com', address: '100 Tech Plaza, Silicon Valley', ownerId: ownerIds[0] },
      { name: 'Fashion Boutique Central', email: 'info@fashionboutique.com', address: '200 Style Street, Fashion District', ownerId: ownerIds[1] },
      { name: 'Home Improvement Warehouse', email: 'support@homeimprovement.com', address: '300 Builder Blvd, Construction Zone', ownerId: null },
      { name: 'Gourmet Food Market Plus', email: 'hello@gourmetmarket.com', address: '400 Culinary Court, Food Town', ownerId: null },
      { name: 'Sports Equipment Store', email: 'contact@sportsstore.com', address: '500 Athletic Ave, Sports City', ownerId: null }
    ];

    for (const store of stores) {
      const result = await db.query(
        `INSERT INTO stores (name, email, address, owner_id) 
         VALUES ($1, $2, $3, $4) 
         RETURNING id`,
        [store.name, store.email, store.address, store.ownerId]
      );
      storeIds.push(result.rows[0].id);
    }

    // Create ratings
    const ratingsData = [
      // Store 1 ratings
      { userId: userIds[0], storeId: storeIds[0], rating: 5 },
      { userId: userIds[1], storeId: storeIds[0], rating: 4 },
      { userId: userIds[2], storeId: storeIds[0], rating: 5 },
      { userId: userIds[3], storeId: storeIds[0], rating: 3 },
      
      // Store 2 ratings
      { userId: userIds[0], storeId: storeIds[1], rating: 4 },
      { userId: userIds[1], storeId: storeIds[1], rating: 5 },
      { userId: userIds[4], storeId: storeIds[1], rating: 4 },
      
      // Store 3 ratings
      { userId: userIds[2], storeId: storeIds[2], rating: 3 },
      { userId: userIds[3], storeId: storeIds[2], rating: 4 },
      { userId: userIds[4], storeId: storeIds[2], rating: 5 },
      
      // Store 4 ratings
      { userId: userIds[0], storeId: storeIds[3], rating: 5 },
      { userId: userIds[2], storeId: storeIds[3], rating: 5 },
      { userId: userIds[3], storeId: storeIds[3], rating: 4 },
      
      // Store 5 ratings
      { userId: userIds[1], storeId: storeIds[4], rating: 3 },
      { userId: userIds[4], storeId: storeIds[4], rating: 2 }
    ];

    for (const rating of ratingsData) {
      await db.query(
        `INSERT INTO ratings (user_id, store_id, rating) 
         VALUES ($1, $2, $3)`,
        [rating.userId, rating.storeId, rating.rating]
      );
    }

    // Get summary of created data
    const userCount = await db.query('SELECT COUNT(*) FROM users');
    const storeCount = await db.query('SELECT COUNT(*) FROM stores');
    const ratingCount = await db.query('SELECT COUNT(*) FROM ratings');

    res.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        users: parseInt(userCount.rows[0].count),
        stores: parseInt(storeCount.rows[0].count),
        ratings: parseInt(ratingCount.rows[0].count),
        credentials: {
          admin: { email: 'admin@storerating.com', password: 'Password123!' },
          user: { email: 'john@example.com', password: 'Password123!' },
          storeOwner: { email: 'alice@storeowner.com', password: 'Password123!' }
        }
      }
    });
  } catch (error) {
    console.error('Seed error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to seed database',
      error: error.message
    });
  }
};

module.exports = {
  seedDatabase
};
