-- ============================================================
-- Task 3: MySQL Database Script - Student Management System
-- Database Name: student_db
-- Table Name: students
-- ============================================================

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

-- 2. Create Table
DROP TABLE IF EXISTS students;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15) NOT NULL,
    department VARCHAR(50) NOT NULL
);

-- 3. Insert at least 5 Student Records
INSERT INTO students (name, email, phone, department) VALUES
('Alex Morgan', 'alex.morgan@university.edu', '9876543210', 'Computer Science'),
('David Miller', 'david.miller@university.edu', '9123456780', 'Information Technology'),
('Sophia Chen', 'sophia.chen@university.edu', '9988776655', 'Electronics & Communication'),
('James Wilson', 'james.wilson@university.edu', '9765432109', 'Mechanical Engineering'),
('Emily Taylor', 'emily.taylor@university.edu', '9543210987', 'Civil Engineering');

-- 4. Display all Students
SELECT * FROM students;

-- 5. Search Students by Department
SELECT * FROM students 
WHERE department = 'Computer Science';

-- 6. Update a Student's Phone Number
UPDATE students 
SET phone = '9998887770' 
WHERE id = 1;

-- Verify the updated record
SELECT * FROM students WHERE id = 1;

-- 7. Delete a Student Record
DELETE FROM students 
WHERE id = 5;

-- Verify all remaining students after deletion
SELECT * FROM students;
