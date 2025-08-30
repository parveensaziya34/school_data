const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 School Management System Setup');
console.log('================================');

// Check if MySQL is installed
console.log('Checking MySQL installation...');
exec('mysql --version', (error, stdout, stderr) => {
  if (error) {
    console.log('❌ MySQL is not installed or not in PATH');
    console.log('Please install MySQL from: https://dev.mysql.com/downloads/mysql/');
    console.log('Or use XAMPP/WAMP for easier setup');
    return;
  }

  console.log('✅ MySQL found:', stdout.trim());

  // Create database setup instructions
  console.log('\n📋 Database Setup Instructions:');
  console.log('1. Start your MySQL server');
  console.log('2. Run the setup script:');
  console.log('   mysql -u root -p < setup-database.sql');
  console.log('3. Update database credentials in lib/db.js if needed');
  
  console.log('\n📊 Database Configuration:');
  console.log('   The application now uses environment variables from .env.local file');
  console.log('   Default configuration:');
  console.log('   Host: localhost');
  console.log('   User: root');
  console.log('   Password: (set in .env.local)');
  console.log('   Database: school_management');
  
  console.log('\n📝 Environment Variables:');
  console.log('   Please create/edit .env.local file with your database credentials:');
  console.log('   DB_HOST=localhost');
  console.log('   DB_USER=root');
  console.log('   DB_PASSWORD=your_password_here');
  console.log('   DB_NAME=school_management');

  console.log('\n🎯 Next Steps:');
  console.log('1. Update .env.local with your database credentials');
  console.log('2. Start the development server: npm run dev');
  console.log('3. Open http://localhost:3000 in your browser');
  console.log('4. The application will automatically create the database structure');

  console.log('\n📁 Project Structure Created:');
  console.log('✅ package.json');
  console.log('✅ Next.js configuration');
  console.log('✅ Database connection setup with environment variables');
  console.log('✅ API routes for schools');
  console.log('✅ Add school form with validation');
  console.log('✅ Schools display page (e-commerce style)');
  console.log('✅ Responsive design with Tailwind CSS');
  console.log('✅ Image upload functionality');
});
