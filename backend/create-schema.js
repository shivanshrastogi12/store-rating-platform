const { query } = require('./src/config/database');
const fs = require('fs');

async function createSchema() {
  try {
    console.log('Creating database schema...');
    
    const schema = fs.readFileSync('./src/database/schema.sql', 'utf8');
    await query(schema);
    
    console.log('✅ Schema created successfully!');
    
    // Check created tables
    const tables = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    console.log('Tables created:', tables.rows.map(r => r.table_name));
    
    process.exit(0);
  } catch(error) {
    console.error('❌ Error creating schema:', error.message);
    process.exit(1);
  }
}

createSchema();
