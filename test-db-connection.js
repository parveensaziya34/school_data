import mysql from 'mysql2/promise';

async function testConnection() {
  try {
    console.log('Testing database connection...');
    
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'school_management'
    });

    console.log('✅ Connected to MySQL successfully!');
    
    // Test query
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM schools');
    console.log(`📊 Found ${rows[0].count} schools in the database`);
    
    await connection.end();
    return true;
    
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('Please check your environment variables in .env.local file');
    console.log('Make sure DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME are set correctly');
    return false;
  }
}

testConnection();
