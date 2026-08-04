# Student Management System - Intern Task

A comprehensive Student Management System covering Web Frontend (HTML, CSS, Vanilla JavaScript), Java Console Application, and MySQL Database queries.

---

## 📁 Directory Structure

```text
Intern_Task/
│── index.html          # Task 1: Login Page
│── dashboard.html      # Task 1: Dashboard Page
│── student.html        # Task 1: Student Registration & List Page
│
│── css/
│   └── style.css       # Task 1: Responsive Modern CSS Stylesheet
│
│── js/
│   └── app.js          # Task 1: Vanilla JavaScript App Logic & LocalStorage
│
│── java/
│   └── StudentManagement.java  # Task 2: Console-Based Java Application
│
│── sql/
│   └── student_db.sql  # Task 3: MySQL Database Script (DDL & DML)
│
└── README.md           # Project Documentation
```

---

## 🚀 Task 1 – Frontend Development (HTML, CSS & Vanilla JavaScript)

### Features
1. **Login Page (`index.html`)**:
   - Clean card-based login authentication interface.
   - Form validation for email & password.
   - Demo credentials helper.
2. **Dashboard (`dashboard.html`)**:
   - Navigation sidebar with active indicators.
   - Overview stat cards (Total Students, Active Departments, System Health).
   - Quick action button to register students.
   - Table displaying recent registrations.
3. **Student Directory (`student.html`)**:
   - **Student Registration Form**: Name, Email, Phone Number, Department (Dropdown), Gender (Radio buttons), Date of Birth.
   - **Form Validation**: Client-side validations for mandatory fields, valid email pattern (`user@domain.com`), and exact 10-digit phone number.
   - **Student List**: Dynamic table rendering stored records from browser `localStorage`.
   - **Actions**: Edit student records via interactive modal and Delete student records with confirmation.
   - **Live Search**: Search bar to filter student records by name in real-time.

### How to Run
Open `index.html` in any web browser (Chrome, Firefox, Edge, Safari). No web server required!

---

## ☕ Task 2 – Java Programming

### Console-Based Student Management System (`java/StudentManagement.java`)

### Features
- Menu-driven console application with 4 main options:
  1. **Add Student**: Prompts for Name, Email, 10-digit Phone, and Department with validation checks.
  2. **View Students**: Displays all registered students in a formatted tabular layout.
  3. **Search Student**: Filters and displays students matching a name search term.
  4. **Exit**: Gracefully exits the application loop.
- Uses Object-Oriented Programming concepts (`Student` class), `ArrayList`, methods, loops, and conditional statements.

### How to Run
1. Open terminal / command prompt.
2. Navigate to `Intern_Task` directory:
   ```bash
   cd Intern_Task
   ```
3. Compile the Java file:
   ```bash
   javac java/StudentManagement.java
   ```
4. Run the application:
   ```bash
   java -cp java StudentManagement
   ```

---

## 🗄️ Task 3 – MySQL Database

### Database Script (`sql/student_db.sql`)

### Queries Included
1. `CREATE DATABASE student_db;`
2. `CREATE TABLE students (...)` with columns `id`, `name`, `email`, `phone`, `department`.
3. `INSERT INTO students ...` inserting 5 initial student records.
4. `SELECT * FROM students;` displaying all student records.
5. `SELECT * FROM students WHERE department = '...';` searching students by department.
6. `UPDATE students SET phone = '...' WHERE id = ...;` updating phone number.
7. `DELETE FROM students WHERE id = ...;` deleting a student record.

### How to Run
Import and execute `sql/student_db.sql` in MySQL Command Line Client or MySQL Workbench:
```bash
mysql -u root -p < sql/student_db.sql
```
