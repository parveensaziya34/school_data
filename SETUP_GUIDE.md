# School Management System - Setup Guide

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18 or higher)
- MySQL Server (version 8.0+ recommended)
- npm or yarn package manager

### 2. Installation

```bash
# Install dependencies
npm install

# Set up MySQL database (choose one method)
```

### 3. MySQL Database Setup

#### Option A: Automatic Setup (Recommended)
1. Start your MySQL server
2. Update the `.env.local` file with your MySQL credentials:
   ```env
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=your_mysql_password_here
   MYSQL_DATABASE=school_management
   ```

3. The application will automatically create the database and table structure when you first run it

#### Option B: Manual Setup
```bash
# Login to MySQL
mysql -u root -p

# Run the setup script
source setup-database.sql
```

### 4. Run the Application

```bash
# Start development server
npm run dev
```

### 5. Access the Application
Open your browser and navigate to: http://localhost:3000

## 📋 Features Implemented

### ✅ Page 1: Add School Form (`/addSchool`)
- **Form Validation**: All fields validated with react-hook-form
- **Required Fields**: Name, Address, City, State, Contact, Email
- **Email Validation**: Proper email format validation
- **Contact Validation**: 10-digit number validation
- **Image Upload**: Stores images in `public/schoolImages/` folder
- **Responsive Design**: Works on both mobile and desktop

### ✅ Page 2: Show Schools (`/showSchools`)
- **E-commerce Style Display**: Grid layout showing schools like products
- **Displayed Fields**: School name, address, city, and image
- **Responsive Design**: Adapts to different screen sizes
- **Image Handling**: Shows placeholder if no image available
- **Additional Info**: Hover/focus shows contact and email details

### ✅ Database Schema
```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(15) NOT NULL,
  image TEXT,
  email_id VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Configuration

### Environment Variables (.env.local)
```env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=school_management
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Database Connection
The application uses connection pooling with mysql2 for efficient database operations.

## 🎨 Styling
- **Tailwind CSS**: Modern utility-first CSS framework
- **Responsive Design**: Mobile-first approach
- **Professional UI**: Clean, modern interface inspired by e-commerce sites

## 📱 Responsive Features
- Mobile-friendly navigation
- Adaptive grid layouts
- Touch-friendly buttons and forms
- Optimized image display

## 🚨 Troubleshooting

### Common Issues

1. **MySQL Connection Error**
   - Ensure MySQL server is running
   - Check credentials in `.env.local`
   - Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

2. **Port Already in Use**
   - Change port: `npm run dev -- -p 3001`

3. **Image Upload Issues**
   - Check write permissions for `public/schoolImages/`

4. **Module Not Found Errors**
   - Run `npm install` to ensure all dependencies are installed

### Development Commands
```bash
npm run dev    # Development server
npm run build  # Production build
npm run start  # Production server
npm run lint   # Code linting
```

## 📊 Database Operations

The application automatically handles:
- Database creation (if not exists)
- Table creation (if not exists)
- Connection pooling
- Error handling and logging

## 🎯 Usage

1. **Add a School**: Navigate to `/addSchool` and fill out the form
2. **View Schools**: Go to `/showSchools` to see all schools
3. **Home Page**: `/` provides an overview and navigation

## 🔒 Security Features
- SQL injection prevention with parameterized queries
- File upload validation
- Input sanitization
- Environment variable protection

## 📦 Dependencies
- Next.js 14 - React framework
- React Hook Form - Form handling
- MySQL2 - Database driver
- Multer - File upload handling
- UUID - Unique identifier generation
- Tailwind CSS - Styling

## 🆘 Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify MySQL server status
3. Ensure all environment variables are set correctly
4. Check file permissions for image uploads

---

**Happy Coding!** 🎉
