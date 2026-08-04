import java.util.ArrayList;
import java.util.Scanner;

/**
 * Task 2 - Java Programming: Console-Based Student Management System
 */
class Student {
    private int id;
    private String name;
    private String email;
    private String phone;
    private String department;

    // Constructor
    public Student(int id, String name, String email, String phone, String department) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.department = department;
    }

    // Getters and Setters
    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getDepartment() {
        return department;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    // Display Student Details
    public void displayStudent() {
        System.out.printf("| %-4d | %-20s | %-28s | %-12s | %-25s |\n",
                id, name, email, phone, department);
    }
}

public class StudentManagement {
    private static ArrayList<Student> studentList = new ArrayList<>();
    private static Scanner scanner = new Scanner(System.in);
    private static int nextId = 101;

    public static void main(String[] args) {
        // Pre-populate with initial seed data for immediate testing
        seedInitialData();

        boolean running = true;
        while (running) {
            printMenu();
            System.out.print("Enter your choice (1-4): ");
            String choiceInput = scanner.nextLine().trim();

            switch (choiceInput) {
                case "1":
                    addStudent();
                    break;
                case "2":
                    viewStudents();
                    break;
                case "3":
                    searchStudent();
                    break;
                case "4":
                    System.out.println("\nThank you for using Student Management System. Goodbye!");
                    running = false;
                    break;
                default:
                    System.out.println("\n[ERROR] Invalid option. Please select a number between 1 and 4.");
            }
        }
    }

    private static void seedInitialData() {
        studentList.add(new Student(nextId++, "Alex Morgan", "alex.morgan@univ.edu", "9876543210", "Computer Science"));
        studentList.add(new Student(nextId++, "David Miller", "david.miller@univ.edu", "9123456780", "Information Technology"));
        studentList.add(new Student(nextId++, "Sophia Chen", "sophia.chen@univ.edu", "9988776655", "Electronics & Comm"));
    }

    private static void printMenu() {
        System.out.println("\n=========================================");
        System.out.println("     STUDENT MANAGEMENT SYSTEM MENU     ");
        System.out.println("=========================================");
        System.out.println("1. Add Student");
        System.out.println("2. View Students");
        System.out.println("3. Search Student");
        System.out.println("4. Exit");
        System.out.println("=========================================");
    }

    // Method 1: Add Student
    private static void addStudent() {
        System.out.println("\n--- ADD NEW STUDENT ---");
        
        System.out.print("Enter Student Name: ");
        String name = scanner.nextLine().trim();
        while (name.isEmpty()) {
            System.out.print("Name cannot be empty. Re-enter Name: ");
            name = scanner.nextLine().trim();
        }

        System.out.print("Enter Email Address: ");
        String email = scanner.nextLine().trim();
        while (email.isEmpty() || !email.contains("@")) {
            System.out.print("Valid email required. Re-enter Email: ");
            email = scanner.nextLine().trim();
        }

        System.out.print("Enter 10-digit Phone Number: ");
        String phone = scanner.nextLine().trim();
        while (phone.length() != 10 || !phone.matches("\\d+")) {
            System.out.print("Phone number must be exactly 10 digits. Re-enter Phone: ");
            phone = scanner.nextLine().trim();
        }

        System.out.print("Enter Department: ");
        String department = scanner.nextLine().trim();
        while (department.isEmpty()) {
            System.out.print("Department cannot be empty. Re-enter Department: ");
            department = scanner.nextLine().trim();
        }

        Student newStudent = new Student(nextId++, name, email, phone, department);
        studentList.add(newStudent);

        System.out.println("\n[SUCCESS] Student registered successfully with ID: " + newStudent.getId());
    }

    // Method 2: View All Students
    private static void viewStudents() {
        System.out.println("\n--- STUDENT LIST ---");
        if (studentList.isEmpty()) {
            System.out.println("No student records found.");
            return;
        }

        printTableHeader();
        for (Student s : studentList) {
            s.displayStudent();
        }
        printTableFooter();
    }

    // Method 3: Search Student by Name
    private static void searchStudent() {
        System.out.println("\n--- SEARCH STUDENT BY NAME ---");
        if (studentList.isEmpty()) {
            System.out.println("No student records available to search.");
            return;
        }

        System.out.print("Enter Student Name (or part of name) to search: ");
        String searchName = scanner.nextLine().trim().toLowerCase();

        if (searchName.isEmpty()) {
            System.out.println("Search term cannot be blank.");
            return;
        }

        ArrayList<Student> results = new ArrayList<>();
        for (Student s : studentList) {
            if (s.getName().toLowerCase().contains(searchName)) {
                results.add(s);
            }
        }

        if (results.isEmpty()) {
            System.out.println("No student found matching query: \"" + searchName + "\"");
        } else {
            System.out.println("\nFound " + results.size() + " matching student(s):");
            printTableHeader();
            for (Student s : results) {
                s.displayStudent();
            }
            printTableFooter();
        }
    }

    private static void printTableHeader() {
        System.out.println("+------+----------------------+------------------------------+--------------+---------------------------+");
        System.out.printf("| %-4s | %-20s | %-28s | %-12s | %-25s |\n", "ID", "Name", "Email", "Phone", "Department");
        System.out.println("+------+----------------------+------------------------------+--------------+---------------------------+");
    }

    private static void printTableFooter() {
        System.out.println("+------+----------------------+------------------------------+--------------+---------------------------+");
    }
}
