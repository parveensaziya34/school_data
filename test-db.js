import mysql from 'mysql2/promise';
import { config } from 'dotenv';

// Load environment variables from .env.local
config({ path: '.env.local' });

async function testConnection() {
  try {
    console.log('Testing database connection...');
    console.log('Environment variables loaded:');
    console.log(`DB_HOST: ${process.env.DB_HOST}`);
    console.log(`DB_USER: ${process.env.DB_USER}`);
    console.log(`DB_PASSWORD: ${process.env.DB_PASSWORD ? '*** (set)' : '(not set)'}`);
    console.log(`DB_NAME: ${process.env.DB_NAME}`);
    
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Saziya@123',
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
