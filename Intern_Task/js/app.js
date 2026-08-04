/**
 * Student Management System - App Logic
 */

// Default Seed Data
const defaultStudents = [
  {
    id: "STU-1001",
    name: "Alex Morgan",
    email: "alex.morgan@university.edu",
    phone: "9876543210",
    department: "Computer Science",
    gender: "Female",
    dob: "2001-05-14"
  },
  {
    id: "STU-1002",
    name: "David Miller",
    email: "david.miller@university.edu",
    phone: "9123456780",
    department: "Information Technology",
    gender: "Male",
    dob: "2000-11-22"
  },
  {
    id: "STU-1003",
    name: "Sophia Chen",
    email: "sophia.chen@university.edu",
    phone: "9988776655",
    department: "Electronics & Communication",
    gender: "Female",
    dob: "2002-03-08"
  },
  {
    id: "STU-1004",
    name: "James Wilson",
    email: "james.wilson@university.edu",
    phone: "9765432109",
    department: "Mechanical Engineering",
    gender: "Male",
    dob: "2001-08-30"
  },
  {
    id: "STU-1005",
    name: "Emily Taylor",
    email: "emily.taylor@university.edu",
    phone: "9543210987",
    department: "Civil Engineering",
    gender: "Female",
    dob: "2002-01-19"
  }
];

// Helper: Get Students from LocalStorage
function getStudents() {
  const data = localStorage.getItem("students_db");
  if (!data) {
    localStorage.setItem("students_db", JSON.stringify(defaultStudents));
    return defaultStudents;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Error parsing local storage", e);
    return [];
  }
}

// Helper: Save Students to LocalStorage
function saveStudents(students) {
  localStorage.setItem("students_db", JSON.stringify(students));
}

// Toast Notification
function showToast(message, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${type === "success" ? "✓" : type === "danger" ? "✕" : "ℹ"}</span>
    <div>${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Navigation & Auth
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const toggleBtn = document.getElementById("mobileToggle");
  const sidebar = document.querySelector(".sidebar");
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // Logout Handler
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      sessionStorage.removeItem("isLoggedIn");
      showToast("Logged out successfully!", "warning");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 800);
    });
  }

  // Check Login Page Form
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      
      let isValid = true;
      if (!email) {
        showFieldError("loginEmail", "Email address is required");
        isValid = false;
      } else if (!validateEmail(email)) {
        showFieldError("loginEmail", "Please enter a valid email address");
        isValid = false;
      } else {
        clearFieldError("loginEmail");
      }

      if (!password) {
        showFieldError("loginPassword", "Password is required");
        isValid = false;
      } else {
        clearFieldError("loginPassword");
      }

      if (isValid) {
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("userEmail", email);
        showToast("Login successful! Redirecting...", "success");
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1000);
      }
    });
  }

  // Check Dashboard Page Stats
  initDashboard();

  // Check Student Page (Tabs, Form, List, Search)
  initStudentPage();
});

// Validation Helpers
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
  const re = /^\d{10}$/;
  return re.test(String(phone));
}

function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.add("is-invalid");
  const errorElement = document.getElementById(`${fieldId}Error`);
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearFieldError(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.remove("is-invalid");
  const errorElement = document.getElementById(`${fieldId}Error`);
  if (errorElement) {
    errorElement.textContent = "";
  }
}

// Initialize Dashboard Metrics
function initDashboard() {
  const totalStudentsEl = document.getElementById("statTotalStudents");
  const totalDeptsEl = document.getElementById("statTotalDepts");
  const recentStudentsTable = document.getElementById("recentStudentsTable");

  if (!totalStudentsEl && !recentStudentsTable) return;

  const students = getStudents();

  if (totalStudentsEl) {
    totalStudentsEl.textContent = students.length;
  }

  if (totalDeptsEl) {
    const depts = new Set(students.map(s => s.department));
    totalDeptsEl.textContent = depts.size;
  }

  if (recentStudentsTable) {
    const recent = students.slice(-5).reverse();
    recentStudentsTable.innerHTML = recent.length > 0 
      ? recent.map(s => `
        <tr>
          <td><strong>${s.id}</strong></td>
          <td>${escapeHtml(s.name)}</td>
          <td>${escapeHtml(s.email)}</td>
          <td><span class="badge badge-dept">${escapeHtml(s.department)}</span></td>
        </tr>
      `).join("")
      : `<tr><td colspan="4" class="empty-state">No students registered yet</td></tr>`;
  }
}

// Initialize Student Management Page
function initStudentPage() {
  const regForm = document.getElementById("registrationForm");
  const studentTableBody = document.getElementById("studentTableBody");
  const searchInput = document.getElementById("searchStudent");
  
  if (!regForm && !studentTableBody) return;

  // Tabs toggle logic
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      tabBtns.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(targetTab)?.classList.add("active");
    });
  });

  // Render Table initially
  renderStudentTable();

  // Search Bar Live Filter
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();
      renderStudentTable(query);
    });
  }

  // Registration Form Submission Validation & Handler
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("studentName").value.trim();
      const email = document.getElementById("studentEmail").value.trim();
      const phone = document.getElementById("studentPhone").value.trim();
      const department = document.getElementById("studentDepartment").value;
      const genderEl = document.querySelector('input[name="studentGender"]:checked');
      const gender = genderEl ? genderEl.value : "";
      const dob = document.getElementById("studentDob").value;

      let isValid = true;

      // Student Name Validation
      if (!name) {
        showFieldError("studentName", "Student Name is required");
        isValid = false;
      } else {
        clearFieldError("studentName");
      }

      // Email Validation
      if (!email) {
        showFieldError("studentEmail", "Email address is required");
        isValid = false;
      } else if (!validateEmail(email)) {
        showFieldError("studentEmail", "Enter a valid email format (e.g. user@domain.com)");
        isValid = false;
      } else {
        clearFieldError("studentEmail");
      }

      // Phone Validation
      if (!phone) {
        showFieldError("studentPhone", "Phone number is required");
        isValid = false;
      } else if (!validatePhone(phone)) {
        showFieldError("studentPhone", "Phone number must contain exactly 10 digits");
        isValid = false;
      } else {
        clearFieldError("studentPhone");
      }

      // Department Validation
      if (!department) {
        showFieldError("studentDepartment", "Please select a department");
        isValid = false;
      } else {
        clearFieldError("studentDepartment");
      }

      // Gender Validation
      const genderErrorEl = document.getElementById("studentGenderError");
      if (!gender) {
        if (genderErrorEl) genderErrorEl.textContent = "Please select gender";
        isValid = false;
      } else {
        if (genderErrorEl) genderErrorEl.textContent = "";
      }

      // Date of Birth Validation
      if (!dob) {
        showFieldError("studentDob", "Date of birth is required");
        isValid = false;
      } else {
        clearFieldError("studentDob");
      }

      if (!isValid) return;

      // Create New Student Record
      const students = getStudents();
      const newId = `STU-${1001 + students.length}`;
      const newStudent = {
        id: newId,
        name,
        email,
        phone,
        department,
        gender,
        dob
      };

      students.push(newStudent);
      saveStudents(students);

      showToast(`Student ${name} registered successfully!`, "success");
      regForm.reset();

      // Switch to Student List Tab and refresh table
      const listTabBtn = document.querySelector('[data-tab="listTab"]');
      if (listTabBtn) listTabBtn.click();
      renderStudentTable();
    });
  }

  // Modal Setup for Editing
  setupEditModal();
}

// Render Student List Table
function renderStudentTable(filterQuery = "") {
  const tableBody = document.getElementById("studentTableBody");
  if (!tableBody) return;

  let students = getStudents();

  if (filterQuery) {
    students = students.filter(s => 
      s.name.toLowerCase().includes(filterQuery.toLowerCase())
    );
  }

  if (students.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-state">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
          <p>${filterQuery ? `No students found matching "${escapeHtml(filterQuery)}"` : 'No student records available.'}</p>
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = students.map(s => `
    <tr>
      <td><strong>${s.id}</strong></td>
      <td>
        <div style="font-weight: 600;">${escapeHtml(s.name)}</div>
      </td>
      <td>${escapeHtml(s.email)}</td>
      <td>${escapeHtml(s.phone)}</td>
      <td><span class="badge badge-dept">${escapeHtml(s.department)}</span></td>
      <td>${escapeHtml(s.gender)}</td>
      <td>${formatDate(s.dob)}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-secondary btn-sm" onclick="openEditModal('${s.id}')">
            Edit
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteStudent('${s.id}')">
            Delete
          </button>
        </div>
      </td>
    </tr>
  `).join("");
}

// Edit Modal Logic
function setupEditModal() {
  const editForm = document.getElementById("editForm");
  if (!editForm) return;

  editForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = document.getElementById("editId").value;
    const name = document.getElementById("editName").value.trim();
    const email = document.getElementById("editEmail").value.trim();
    const phone = document.getElementById("editPhone").value.trim();
    const department = document.getElementById("editDepartment").value;
    const genderEl = document.querySelector('input[name="editGender"]:checked');
    const gender = genderEl ? genderEl.value : "";
    const dob = document.getElementById("editDob").value;

    let isValid = true;

    if (!name) { showFieldError("editName", "Name is required"); isValid = false; } else clearFieldError("editName");
    if (!email || !validateEmail(email)) { showFieldError("editEmail", "Valid email is required"); isValid = false; } else clearFieldError("editEmail");
    if (!phone || !validatePhone(phone)) { showFieldError("editPhone", "10-digit phone number required"); isValid = false; } else clearFieldError("editPhone");
    if (!department) { showFieldError("editDepartment", "Department required"); isValid = false; } else clearFieldError("editDepartment");
    if (!dob) { showFieldError("editDob", "DOB required"); isValid = false; } else clearFieldError("editDob");

    if (!isValid) return;

    let students = getStudents();
    const index = students.findIndex(s => s.id === id);

    if (index !== -1) {
      students[index] = { id, name, email, phone, department, gender, dob };
      saveStudents(students);
      showToast(`Student record for ${name} updated!`, "success");
      closeEditModal();
      renderStudentTable();
    }
  });
}

function openEditModal(studentId) {
  const students = getStudents();
  const student = students.find(s => s.id === studentId);
  if (!student) return;

  document.getElementById("editId").value = student.id;
  document.getElementById("editName").value = student.name;
  document.getElementById("editEmail").value = student.email;
  document.getElementById("editPhone").value = student.phone;
  document.getElementById("editDepartment").value = student.department;
  document.getElementById("editDob").value = student.dob;

  const radioBtn = document.querySelector(`input[name="editGender"][value="${student.gender}"]`);
  if (radioBtn) radioBtn.checked = true;

  const modal = document.getElementById("editModal");
  if (modal) modal.classList.add("active");
}

function closeEditModal() {
  const modal = document.getElementById("editModal");
  if (modal) modal.classList.remove("active");
}

// Delete Student Function
function deleteStudent(studentId) {
  let students = getStudents();
  const student = students.find(s => s.id === studentId);
  if (!student) return;

  if (confirm(`Are you sure you want to delete ${student.name} (${student.id})?`)) {
    students = students.filter(s => s.id !== studentId);
    saveStudents(students);
    showToast(`Student ${student.name} deleted successfully`, "danger");
    renderStudentTable();
  }
}

// Escape HTML utility to prevent XSS
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Format Date utility
function formatDate(dateStr) {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
