-- School Management System Database Setup
-- Run this SQL script in your MySQL server to create the database and table

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS school_management;
USE school_management;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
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

-- Optional: Create a user for the application (adjust credentials as needed)
-- CREATE USER 'school_user'@'localhost' IDENTIFIED BY 'school_password';
-- GRANT ALL PRIVILEGES ON school_management.* TO 'school_user'@'localhost';
-- FLUSH PRIVILEGES;

-- Show table structure
DESCRIBE schools;

-- Sample data (optional)
INSERT INTO schools (name, address, city, state, contact, email_id) VALUES
('Greenwood High School', '123 Education Street', 'Springfield', 'Illinois', '1234567890', 'info@greenwood.edu'),
('Maplewood Academy', '456 Learning Avenue', 'Chicago', 'Illinois', '0987654321', 'admin@maplewood.edu'),
('Riverside Elementary', '789 Knowledge Road', 'New York', 'New York', '1122334455', 'contact@riverside.edu');

-- Verify data
SELECT * FROM schools;
