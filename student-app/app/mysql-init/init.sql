-- Student Management System Database Schema
-- Initialize the student_db database with students table

CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    age INT NOT NULL,
    course VARCHAR(100) NOT NULL,
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name),
    INDEX idx_email (email),
    INDEX idx_course (course)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO students (name, email, age, course) VALUES
    ('Alice Johnson', 'alice.johnson@university.edu', 20, 'Computer Science'),
    ('Bob Smith', 'bob.smith@university.edu', 22, 'Data Science'),
    ('Charlie Brown', 'charlie.brown@university.edu', 21, 'Software Engineering'),
    ('Diana Prince', 'diana.prince@university.edu', 23, 'Cyber Security'),
    ('Ethan Hunt', 'ethan.hunt@university.edu', 19, 'Information Technology'),
    ('Fiona Gallagher', 'fiona.gallagher@university.edu', 20, 'Business Administration');

-- Display created table
SELECT * FROM students;
