/* ============================================================
   EduTrack Pro - School Result Management System
   Complete Single-Page Application JavaScript
   ============================================================ */

/* ------------------------------------------------------------
   1. MOCK DATA
   ------------------------------------------------------------ */
const MOCK = {
  students: [
    { id: 'STU001', name: 'Arjun Sharma', class: '10-A', rollNo: 1, gender: 'Male', dob: '2008-04-15', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', address: '123, Gandhi Nagar', phone: '9876543210', email: 'arjun.sharma@school.com' },
    { id: 'STU002', name: 'Priya Patel', class: '10-A', rollNo: 2, gender: 'Female', dob: '2008-07-22', fatherName: 'Amit Patel', motherName: 'Sunita Patel', address: '456, Nehru Colony', phone: '9876543211', email: 'priya.patel@school.com' },
    { id: 'STU003', name: 'Rohit Singh', class: '10-A', rollNo: 3, gender: 'Male', dob: '2008-01-10', fatherName: 'Vikram Singh', motherName: 'Anita Singh', address: '789, Indira Nagar', phone: '9876543212', email: 'rohit.singh@school.com' },
    { id: 'STU004', name: 'Ananya Gupta', class: '10-B', rollNo: 1, gender: 'Female', dob: '2008-09-05', fatherName: 'Suresh Gupta', motherName: 'Neha Gupta', address: '321, Lake View', phone: '9876543213', email: 'ananya.gupta@school.com' },
    { id: 'STU005', name: 'Vikram Joshi', class: '10-B', rollNo: 2, gender: 'Male', dob: '2008-03-18', fatherName: 'Ravi Joshi', motherName: 'Kavita Joshi', address: '654, Hill Road', phone: '9876543214', email: 'vikram.joshi@school.com' },
    { id: 'STU006', name: 'Sneha Reddy', class: '10-B', rollNo: 3, gender: 'Female', dob: '2008-11-30', fatherName: 'Mohan Reddy', motherName: 'Latha Reddy', address: '987, Park Street', phone: '9876543215', email: 'sneha.reddy@school.com' },
    { id: 'STU007', name: 'Aryan Verma', class: '9-A', rollNo: 1, gender: 'Male', dob: '2009-05-12', fatherName: 'Deepak Verma', motherName: 'Pooja Verma', address: '111, Sector 5', phone: '9876543216', email: 'aryan.verma@school.com' },
    { id: 'STU008', name: 'Divya Nair', class: '9-A', rollNo: 2, gender: 'Female', dob: '2009-08-25', fatherName: 'Gopal Nair', motherName: 'Radha Nair', address: '222, Temple Road', phone: '9876543217', email: 'divya.nair@school.com' },
    { id: 'STU009', name: 'Karan Mehta', class: '9-B', rollNo: 1, gender: 'Male', dob: '2009-02-14', fatherName: 'Ashok Mehta', motherName: 'Meera Mehta', address: '333, College Road', phone: '9876543218', email: 'karan.mehta@school.com' },
    { id: 'STU010', name: 'Isha Kapoor', class: '9-B', rollNo: 2, gender: 'Female', dob: '2009-06-30', fatherName: 'Sanjay Kapoor', motherName: 'Ritu Kapoor', address: '444, Mall Road', phone: '9876543219', email: 'isha.kapoor@school.com' },
    { id: 'STU011', name: 'Rahul Kumar', class: '10-A', rollNo: 4, gender: 'Male', dob: '2008-12-01', fatherName: 'Manoj Kumar', motherName: 'Geeta Kumar', address: '555, Station Road', phone: '9876543220', email: 'rahul.kumar@school.com' },
    { id: 'STU012', name: 'Neha Agarwal', class: '10-A', rollNo: 5, gender: 'Female', dob: '2008-05-20', fatherName: 'Rakesh Agarwal', motherName: 'Shweta Agarwal', address: '666, Market Road', phone: '9876543221', email: 'neha.agarwal@school.com' },
  ],
  teachers: [
    { id: 'TCH001', name: 'Dr. Suresh Kumar', subject: 'Mathematics', email: 'suresh.kumar@school.com', phone: '9988776655', qualification: 'Ph.D. Mathematics', experience: 15, address: '12, Teacher Colony', classAssigned: '10-A' },
    { id: 'TCH002', name: 'Mrs. Lata Verma', subject: 'Science', email: 'lata.verma@school.com', phone: '9988776654', qualification: 'M.Sc. Physics', experience: 12, address: '34, Teacher Colony', classAssigned: '10-B' },
    { id: 'TCH003', name: 'Mr. Rajesh Pandey', subject: 'English', email: 'rajesh.pandey@school.com', phone: '9988776653', qualification: 'M.A. English', experience: 10, address: '56, Teacher Colony', classAssigned: '9-A' },
    { id: 'TCH004', name: 'Ms. Anita Desai', subject: 'Hindi', email: 'anita.desai@school.com', phone: '9988776652', qualification: 'M.A. Hindi', experience: 8, address: '78, Teacher Colony', classAssigned: '9-B' },
    { id: 'TCH005', name: 'Mr. Vikram Sharma', subject: 'Social Studies', email: 'vikram.sharma@school.com', phone: '9988776651', qualification: 'M.A. History', experience: 14, address: '90, Teacher Colony', classAssigned: '10-A' },
    { id: 'TCH006', name: 'Mrs. Pooja Gupta', subject: 'Computer Science', email: 'pooja.gupta@school.com', phone: '9988776650', qualification: 'M.Tech CSE', experience: 6, address: '100, IT Colony', classAssigned: '9-A' },
  ],
  classes: [
    { id: '10-A', name: '10-A', section: 'A', grade: 10, classTeacher: 'Dr. Suresh Kumar', roomNo: '101', strength: 5 },
    { id: '10-B', name: '10-B', section: 'B', grade: 10, classTeacher: 'Mrs. Lata Verma', roomNo: '102', strength: 3 },
    { id: '9-A', name: '9-A', section: 'A', grade: 9, classTeacher: 'Mr. Rajesh Pandey', roomNo: '201', strength: 2 },
    { id: '9-B', name: '9-B', section: 'B', grade: 9, classTeacher: 'Ms. Anita Desai', roomNo: '202', strength: 2 },
  ],
  subjects: [
    { id: 'SUB001', name: 'Mathematics', code: 'MTH101', teacher: 'Dr. Suresh Kumar', class: '10-A', maxMarks: 100 },
    { id: 'SUB002', name: 'Science', code: 'SCI101', teacher: 'Mrs. Lata Verma', class: '10-A', maxMarks: 100 },
    { id: 'SUB003', name: 'English', code: 'ENG101', teacher: 'Mr. Rajesh Pandey', class: '10-A', maxMarks: 100 },
    { id: 'SUB004', name: 'Hindi', code: 'HIN101', teacher: 'Ms. Anita Desai', class: '10-A', maxMarks: 100 },
    { id: 'SUB005', name: 'Social Studies', code: 'SST101', teacher: 'Mr. Vikram Sharma', class: '10-A', maxMarks: 100 },
  ],
  marks: [
    { id: 'MRK001', studentId: 'STU001', classId: '10-A', subject: 'Mathematics', marks: 95, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK002', studentId: 'STU001', classId: '10-A', subject: 'Science', marks: 88, total: 100, grade: 'A', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK003', studentId: 'STU001', classId: '10-A', subject: 'English', marks: 82, total: 100, grade: 'A', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK004', studentId: 'STU001', classId: '10-A', subject: 'Hindi', marks: 90, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK005', studentId: 'STU001', classId: '10-A', subject: 'Social Studies', marks: 78, total: 100, grade: 'B+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK006', studentId: 'STU002', classId: '10-A', subject: 'Mathematics', marks: 85, total: 100, grade: 'A', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK007', studentId: 'STU002', classId: '10-A', subject: 'Science', marks: 92, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK008', studentId: 'STU002', classId: '10-A', subject: 'English', marks: 76, total: 100, grade: 'B+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK009', studentId: 'STU002', classId: '10-A', subject: 'Hindi', marks: 88, total: 100, grade: 'A', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK010', studentId: 'STU002', classId: '10-A', subject: 'Social Studies', marks: 81, total: 100, grade: 'A', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK011', studentId: 'STU003', classId: '10-A', subject: 'Mathematics', marks: 72, total: 100, grade: 'B+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK012', studentId: 'STU003', classId: '10-A', subject: 'Science', marks: 65, total: 100, grade: 'B', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK013', studentId: 'STU003', classId: '10-A', subject: 'English', marks: 91, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK014', studentId: 'STU003', classId: '10-A', subject: 'Hindi', marks: 70, total: 100, grade: 'B+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK015', studentId: 'STU003', classId: '10-A', subject: 'Social Studies', marks: 58, total: 100, grade: 'C+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK016', studentId: 'STU011', classId: '10-A', subject: 'Mathematics', marks: 45, total: 100, grade: 'C+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK017', studentId: 'STU011', classId: '10-A', subject: 'Science', marks: 52, total: 100, grade: 'C+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK018', studentId: 'STU011', classId: '10-A', subject: 'English', marks: 61, total: 100, grade: 'B', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK019', studentId: 'STU011', classId: '10-A', subject: 'Hindi', marks: 38, total: 100, grade: 'C', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK020', studentId: 'STU011', classId: '10-A', subject: 'Social Studies', marks: 55, total: 100, grade: 'C+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK021', studentId: 'STU012', classId: '10-A', subject: 'Mathematics', marks: 98, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK022', studentId: 'STU012', classId: '10-A', subject: 'Science', marks: 94, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK023', studentId: 'STU012', classId: '10-A', subject: 'English', marks: 89, total: 100, grade: 'A', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK024', studentId: 'STU012', classId: '10-A', subject: 'Hindi', marks: 96, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
    { id: 'MRK025', studentId: 'STU012', classId: '10-A', subject: 'Social Studies', marks: 93, total: 100, grade: 'A+', examType: 'Final', term: 'Term 1', year: 2025 },
  ],
  notifications: [
    { id: 'NOT001', title: 'Exam Schedule Released', message: 'Final term exam schedule has been published. Check the schedule section.', date: '2025-12-10', type: 'info', target: 'all' },
    { id: 'NOT002', title: 'Result Declaration', message: 'Term 1 results have been declared. Students can check their results.', date: '2025-12-15', type: 'success', target: 'all' },
    { id: 'NOT003', title: 'Staff Meeting', message: 'Staff meeting on Friday at 2:00 PM in the conference room.', date: '2025-12-08', type: 'warning', target: 'teacher' },
    { id: 'NOT004', title: 'Holiday Notice', message: 'School will remain closed on Dec 25 for Christmas.', date: '2025-12-20', type: 'info', target: 'all' },
  ],
  attendance: [
    { month: 'Jul', percentage: 95 }, { month: 'Aug', percentage: 88 }, { month: 'Sep', percentage: 92 },
    { month: 'Oct', percentage: 85 }, { month: 'Nov', percentage: 90 }, { month: 'Dec', percentage: 87 },
  ],
  performanceTrend: [
    { month: 'Jul', avg: 76 }, { month: 'Aug', avg: 78 }, { month: 'Sep', avg: 82 },
    { month: 'Oct', avg: 79 }, { month: 'Nov', avg: 85 }, { month: 'Dec', avg: 88 },
  ],
  translations: {
    en: {
      appName: 'EduTrack Pro', dashboard: 'Dashboard', students: 'Students', teachers: 'Teachers',
      classes: 'Classes', subjects: 'Subjects', marks: 'Marks', results: 'Results',
      attendance: 'Attendance', notifications: 'Notifications', settings: 'Settings',
      login: 'Login', logout: 'Logout', welcome: 'Welcome', totalStudents: 'Total Students',
      totalTeachers: 'Total Teachers', totalClasses: 'Total Classes', performance: 'Performance',
      export: 'Export', addNew: 'Add New', search: 'Search', noData: 'No data available',
      rank: 'Rank', percentage: 'Percentage', grade: 'Grade', action: 'Action',
      edit: 'Edit', delete: 'Delete', cancel: 'Cancel', save: 'Save',
      name: 'Name', email: 'Email', phone: 'Phone', address: 'Address',
    },
    hi: {
      appName: 'एडट्रैक प्रो', dashboard: 'डैशबोर्ड', students: 'छात्र', teachers: 'शिक्षक',
      classes: 'कक्षाएं', subjects: 'विषय', marks: 'अंक', results: 'परिणाम',
      attendance: 'उपस्थिति', notifications: 'सूचनाएं', settings: 'सेटिंग्स',
      login: 'लॉगिन', logout: 'लॉगआउट', welcome: 'स्वागत है', totalStudents: 'कुल छात्र',
      totalTeachers: 'कुल शिक्षक', totalClasses: 'कुल कक्षाएं', performance: 'प्रदर्शन',
      export: 'निर्यात', addNew: 'नया जोड़ें', search: 'खोजें', noData: 'कोई डेटा उपलब्ध नहीं',
      rank: 'रैंक', percentage: 'प्रतिशत', grade: 'ग्रेड', action: 'कार्रवाई',
      edit: 'संपादित करें', delete: 'हटाएं', cancel: 'रद्द करें', save: 'सहेजें',
      name: 'नाम', email: 'ईमेल', phone: 'फोन', address: 'पता',
    }
  }
};

/* ------------------------------------------------------------
   2. UTILITY FUNCTIONS
   ------------------------------------------------------------ */
function calculateGrade(marks, total) {
  const pct = (marks / total) * 100;
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B+';
  if (pct >= 60) return 'B';
  if (pct >= 50) return 'C+';
  if (pct >= 40) return 'C';
  if (pct >= 33) return 'D';
  return 'F';
}

function calculatePercentage(marks, total) {
  if (!total) return 0;
  return Math.round((marks / total) * 100);
}

function calculateRank(students, studentId, classId) {
  const classStudents = students.filter(s => s.classId === classId);
  const sorted = classStudents.sort((a, b) => {
    const aMarks = MOCK.marks.filter(m => m.studentId === a.id).reduce((s, m) => s + m.marks, 0);
    const bMarks = MOCK.marks.filter(m => m.studentId === b.id).reduce((s, m) => s + m.marks, 0);
    return bMarks - aMarks;
  });
  const idx = sorted.findIndex(s => s.id === studentId);
  return idx + 1;
}

function getGradePoints(grade) {
  const map = { 'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C+': 6, 'C': 5, 'D': 4, 'F': 0 };
  return map[grade] || 0;
}

function generateId(prefix) {
  const num = Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
  return prefix + '-' + num;
}

function getCurrentLanguage() {
  return App.state && App.state.lang ? App.state.lang : 'en';
}

function t(key) {
  const lang = getCurrentLanguage();
  return MOCK.translations[lang] && MOCK.translations[lang][key] ? MOCK.translations[lang][key] : key;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/* ------------------------------------------------------------
   3. MAIN APP OBJECT
   ------------------------------------------------------------ */
const App = {
  state: {
    currentUser: null,
    role: null,
    theme: 'light',
    lang: 'en',
    notificationsOpen: false,
    profileMenuOpen: false,
    currentPage: 'login-page',
    currentAdminSection: 'overview',
    currentTeacherSection: 'classes',
    currentStudentSection: 'results',
  },

  init() {
    this.loadTheme();
    this.loadSession();
    this.setupEventListeners();
    if (this.state.currentUser) {
      this.showPage(this.state.role + '-dashboard');
      this.loadDashboardData();
    } else {
      this.showPage('login-page');
    }
  },

  loadTheme() {
    const saved = localStorage.getItem('edutrack_theme');
    if (saved) {
      this.state.theme = saved;
      document.documentElement.setAttribute('data-theme', saved);
    }
  },

  loadSession() {
    const session = localStorage.getItem('edutrack_session');
    if (session) {
      try {
        const data = JSON.parse(session);
        this.state.currentUser = data.user;
        this.state.role = data.role;
      } catch (e) {
        localStorage.removeItem('edutrack_session');
      }
    }
  },

  saveSession() {
    const data = { user: this.state.currentUser, role: this.state.role };
    localStorage.setItem('edutrack_session', JSON.stringify(data));
  },

  clearSession() {
    localStorage.removeItem('edutrack_session');
    this.state.currentUser = null;
    this.state.role = null;
  },

  setupEventListeners() {
    window.addEventListener('click', (e) => {
      if (!e.target.closest('.profile-menu-trigger')) {
        this.state.profileMenuOpen = false;
        const menu = document.getElementById('profileDropdownMenu');
        if (menu) menu.classList.remove('active');
      }
      if (!e.target.closest('.notification-bell') && !e.target.closest('.notification-panel')) {
        this.state.notificationsOpen = false;
        const panel = document.getElementById('notificationPanel');
        if (panel) panel.classList.remove('active');
      }
    });
  },

  showLoading() {
    const el = document.getElementById('loadingOverlay');
    if (el) el.style.display = 'flex';
  },

  hideLoading() {
    const el = document.getElementById('loadingOverlay');
    if (el) el.style.display = 'none';
  },

  showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(pageId);
    if (page) page.classList.add('active');
    this.state.currentPage = pageId;
  },

  showToast(message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type || 'info'}`;
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span class="toast-message">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('show'); }, 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  /* ----------------------------------------------------------
     3a. AUTHENTICATION
     ---------------------------------------------------------- */
  handleLogin(event) {
    event.preventDefault();
    this.showLoading();
    const form = event.target;
    const email = form.querySelector('#loginEmail')?.value.trim();
    const password = form.querySelector('#loginPassword')?.value;
    const roleTab = document.querySelector('.login-tab.active');
    const role = roleTab ? roleTab.dataset.role : 'student';

    setTimeout(() => {
      this.hideLoading();
      if (!email || !password) {
        this.showToast('Please enter email and password', 'error');
        return;
      }
      if (password.length < 3) {
        this.showToast('Invalid credentials', 'error');
        return;
      }

      const mockUsers = {
        admin: { id: 'ADM001', name: 'Admin User', email: 'admin@school.com', password: 'admin123', avatar: 'AU' },
        teacher: { id: 'TCH001', name: 'Dr. Suresh Kumar', email: 'teacher@school.com', password: 'teacher123', avatar: 'SK' },
        student: { id: 'STU001', name: 'Arjun Sharma', email: 'student@school.com', password: 'student123', avatar: 'AS' },
      };

      let foundUser = null;
      for (const r of ['admin', 'teacher', 'student']) {
        if (r === role && mockUsers[r].email === email && mockUsers[r].password === password) {
          foundUser = { ...mockUsers[r] };
          delete foundUser.password;
          this.state.role = r;
          break;
        }
      }

      if (!foundUser && email.includes('@') && password.length >= 3) {
        if (role === 'admin') {
          foundUser = { id: 'ADM001', name: 'Admin User', email: email, avatar: 'AU' };
          this.state.role = 'admin';
        } else if (role === 'teacher') {
          foundUser = { id: 'TCH001', name: email.split('@')[0], email: email, avatar: 'T' };
          this.state.role = 'teacher';
        } else {
          foundUser = { id: 'STU001', name: email.split('@')[0], email: email, avatar: 'S' };
          this.state.role = 'student';
        }
      }

      if (!foundUser) {
        this.showToast('Invalid email or password', 'error');
        return;
      }

      this.state.currentUser = foundUser;
      this.saveSession();
      this.showToast(`Welcome, ${foundUser.name}!`, 'success');
      this.showPage(this.state.role + '-dashboard');
      this.loadDashboardData();
    }, 600);
  },

  handleLogout() {
    this.clearSession();
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    this.showPage('login-page');
    this.state.currentAdminSection = 'overview';
    this.state.currentTeacherSection = 'classes';
    this.state.currentStudentSection = 'results';
    this.showToast('Logged out successfully', 'info');
  },

  switchLoginTab(role) {
    document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
    const tab = document.querySelector(`.login-tab[data-role="${role}"]`);
    if (tab) tab.classList.add('active');
    const emailInput = document.getElementById('loginEmail');
    const passInput = document.getElementById('loginPassword');
    if (emailInput) {
      emailInput.placeholder = role === 'admin' ? 'admin@school.com' : role === 'teacher' ? 'teacher@school.com' : 'student@school.com';
    }
    if (passInput) {
      passInput.placeholder = role === 'admin' ? 'admin123' : role === 'teacher' ? 'teacher123' : 'student123';
    }
  },

  togglePasswordVisibility() {
    const input = document.getElementById('loginPassword');
    const btn = document.querySelector('.toggle-password');
    if (!input || !btn) return;
    if (input.type === 'password') {
      input.type = 'text';
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>';
    } else {
      input.type = 'password';
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg>';
    }
  },

  /* ----------------------------------------------------------
     3b. ADMIN DASHBOARD
     ---------------------------------------------------------- */
  switchAdminSection(section) {
    this.state.currentAdminSection = section;
    document.querySelectorAll('.admin-section-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.section === section);
    });
    document.querySelectorAll('.admin-section-content').forEach(c => {
      c.classList.toggle('active', c.id === 'admin-' + section);
    });
    switch (section) {
      case 'overview': this.loadAdminOverview(); this.loadAdminCharts(); break;
      case 'students': this.loadStudents(); break;
      case 'teachers': this.loadTeachers(); break;
      case 'classes': this.loadClasses(); break;
      case 'subjects': this.loadSubjects(); break;
      case 'marks': this.loadAdminMarks(); break;
      case 'notifications': break;
    }
  },

  loadAdminOverview() {
    const studentCount = document.getElementById('adminStudentCount');
    const teacherCount = document.getElementById('adminTeacherCount');
    const classCount = document.getElementById('adminClassCount');
    const perfEl = document.getElementById('adminPerformance');
    if (studentCount) studentCount.textContent = MOCK.students.length;
    if (teacherCount) teacherCount.textContent = MOCK.teachers.length;
    if (classCount) classCount.textContent = MOCK.classes.length;
    if (perfEl) {
      const avg = MOCK.performanceTrend.reduce((s, m) => s + m.avg, 0) / MOCK.performanceTrend.length;
      perfEl.textContent = Math.round(avg) + '%';
    }
  },

  loadStudents() {
    const tbody = document.querySelector('#admin-students .data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.students.map(s => `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.class}</td>
        <td>${s.rollNo}</td>
        <td>${s.gender}</td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
        <td class="action-cell">
          <button class="btn btn-sm btn-outline" onclick="App.openStudentModal('edit', '${s.id}')" title="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
          <button class="btn btn-sm btn-danger" onclick="App.deleteStudent('${s.id}')" title="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
        </td>
      </tr>
    `).join('');
  },

  loadTeachers() {
    const tbody = document.querySelector('#admin-teachers .data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.teachers.map(t => `
      <tr>
        <td>${t.id}</td>
        <td>${t.name}</td>
        <td>${t.subject}</td>
        <td>${t.classAssigned || '-'}</td>
        <td>${t.email}</td>
        <td>${t.phone}</td>
        <td>${t.experience} yrs</td>
        <td class="action-cell">
          <button class="btn btn-sm btn-outline" onclick="App.openTeacherModal('edit', '${t.id}')" title="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
          <button class="btn btn-sm btn-danger" onclick="App.deleteTeacher('${t.id}')" title="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
        </td>
      </tr>
    `).join('');
  },

  loadClasses() {
    const tbody = document.querySelector('#admin-classes .data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.classes.map(c => `
      <tr>
        <td>${c.name}</td>
        <td>${c.grade}</td>
        <td>${c.classTeacher}</td>
        <td>${c.roomNo}</td>
        <td>${c.strength}</td>
        <td class="action-cell">
          <button class="btn btn-sm btn-outline" onclick="App.openClassModal('edit', '${c.id}')" title="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
          <button class="btn btn-sm btn-danger" onclick="App.deleteClass('${c.id}')" title="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
        </td>
      </tr>
    `).join('');
  },

  loadSubjects() {
    const tbody = document.querySelector('#admin-subjects .data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.subjects.map(s => `
      <tr>
        <td>${s.code}</td>
        <td>${s.name}</td>
        <td>${s.teacher}</td>
        <td>${s.class}</td>
        <td>${s.maxMarks}</td>
        <td class="action-cell">
          <button class="btn btn-sm btn-outline" onclick="App.openSubjectModal('edit', '${s.id}')" title="Edit"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></button>
          <button class="btn btn-sm btn-danger" onclick="App.deleteSubject('${s.id}')" title="Delete"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
        </td>
      </tr>
    `).join('');
  },

  loadAdminMarks() {
    const tbody = document.querySelector('#admin-marks .data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.marks.map(m => {
      const student = MOCK.students.find(s => s.id === m.studentId);
      return `
      <tr>
        <td>${m.studentId}</td>
        <td>${student ? student.name : 'Unknown'}</td>
        <td>${m.subject}</td>
        <td>${m.marks}</td>
        <td>${m.total}</td>
        <td>${calculatePercentage(m.marks, m.total)}%</td>
        <td><span class="grade-badge grade-${m.grade.toLowerCase().replace('+', 'p')}">${m.grade}</span></td>
      </tr>`;
    }).join('');
  },

  /* ---- Admin Modals ---- */
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      modal.querySelector('.modal-backdrop')?.addEventListener('click', () => this.closeModal(modalId));
    }
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
  },

  openStudentModal(mode, data) {
    const modal = document.getElementById('studentModal');
    if (!modal) return;
    const title = modal.querySelector('.modal-title');
    const form = modal.querySelector('form');
    if (title) title.textContent = mode === 'add' ? 'Add Student' : 'Edit Student';
    if (form) form.dataset.mode = mode;
    if (mode === 'edit' && data) {
      const student = MOCK.students.find(s => s.id === data) || data;
      const fields = ['id', 'name', 'class', 'rollNo', 'gender', 'dob', 'fatherName', 'motherName', 'address', 'phone', 'email'];
      fields.forEach(f => {
        const inp = form?.querySelector(`[name="student-${f}"]`);
        if (inp) inp.value = student[f] || '';
      });
    } else {
      form?.querySelector('[name="student-id"]')?.value && (form.querySelector('[name="student-id"]').value = generateId('STU'));
      form?.reset();
      const idField = form?.querySelector('[name="student-id"]');
      if (idField) idField.value = generateId('STU');
    }
    this.openModal('studentModal');
  },

  saveStudent() {
    const form = document.querySelector('#studentModal form');
    if (!form) return;
    const data = {
      id: form.querySelector('[name="student-id"]')?.value || generateId('STU'),
      name: form.querySelector('[name="student-name"]')?.value || 'Unknown',
      class: form.querySelector('[name="student-class"]')?.value || '10-A',
      rollNo: parseInt(form.querySelector('[name="student-rollNo"]')?.value) || 1,
      gender: form.querySelector('[name="student-gender"]')?.value || 'Male',
      dob: form.querySelector('[name="student-dob"]')?.value || '2008-01-01',
      fatherName: form.querySelector('[name="student-fatherName"]')?.value || '',
      motherName: form.querySelector('[name="student-motherName"]')?.value || '',
      address: form.querySelector('[name="student-address"]')?.value || '',
      phone: form.querySelector('[name="student-phone"]')?.value || '',
      email: form.querySelector('[name="student-email"]')?.value || '',
    };
    const idx = MOCK.students.findIndex(s => s.id === data.id);
    if (idx >= 0) {
      MOCK.students[idx] = { ...MOCK.students[idx], ...data };
      this.showToast('Student updated successfully', 'success');
    } else {
      MOCK.students.push(data);
      this.showToast('Student added successfully', 'success');
    }
    this.closeModal('studentModal');
    this.loadStudents();
  },

  deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    MOCK.students = MOCK.students.filter(s => s.id !== id);
    this.showToast('Student deleted successfully', 'success');
    this.loadStudents();
  },

  openTeacherModal(mode, data) {
    const modal = document.getElementById('teacherModal');
    if (!modal) return;
    const title = modal.querySelector('.modal-title');
    const form = modal.querySelector('form');
    if (title) title.textContent = mode === 'add' ? 'Add Teacher' : 'Edit Teacher';
    if (form) form.dataset.mode = mode;
    if (mode === 'edit' && data) {
      const teacher = MOCK.teachers.find(t => t.id === data) || data;
      const fields = ['id', 'name', 'subject', 'email', 'phone', 'qualification', 'experience', 'address', 'classAssigned'];
      fields.forEach(f => {
        const inp = form?.querySelector(`[name="teacher-${f}"]`);
        if (inp) inp.value = teacher[f] || '';
      });
    } else {
      form?.reset();
      const idField = form?.querySelector('[name="teacher-id"]');
      if (idField) idField.value = generateId('TCH');
    }
    this.openModal('teacherModal');
  },

  saveTeacher() {
    const form = document.querySelector('#teacherModal form');
    if (!form) return;
    const data = {
      id: form.querySelector('[name="teacher-id"]')?.value || generateId('TCH'),
      name: form.querySelector('[name="teacher-name"]')?.value || 'Unknown',
      subject: form.querySelector('[name="teacher-subject"]')?.value || '',
      email: form.querySelector('[name="teacher-email"]')?.value || '',
      phone: form.querySelector('[name="teacher-phone"]')?.value || '',
      qualification: form.querySelector('[name="teacher-qualification"]')?.value || '',
      experience: parseInt(form.querySelector('[name="teacher-experience"]')?.value) || 0,
      address: form.querySelector('[name="teacher-address"]')?.value || '',
      classAssigned: form.querySelector('[name="teacher-classAssigned"]')?.value || '',
    };
    const idx = MOCK.teachers.findIndex(t => t.id === data.id);
    if (idx >= 0) {
      MOCK.teachers[idx] = { ...MOCK.teachers[idx], ...data };
      this.showToast('Teacher updated successfully', 'success');
    } else {
      MOCK.teachers.push(data);
      this.showToast('Teacher added successfully', 'success');
    }
    this.closeModal('teacherModal');
    this.loadTeachers();
  },

  deleteTeacher(id) {
    if (!confirm('Are you sure you want to delete this teacher?')) return;
    MOCK.teachers = MOCK.teachers.filter(t => t.id !== id);
    this.showToast('Teacher deleted successfully', 'success');
    this.loadTeachers();
  },

  openClassModal(mode, data) {
    const modal = document.getElementById('classModal');
    if (!modal) return;
    const title = modal.querySelector('.modal-title');
    const form = modal.querySelector('form');
    if (title) title.textContent = mode === 'add' ? 'Add Class' : 'Edit Class';
    if (form) form.dataset.mode = mode;
    if (mode === 'edit' && data) {
      const cls = MOCK.classes.find(c => c.id === data) || data;
      const fields = ['id', 'name', 'section', 'grade', 'classTeacher', 'roomNo', 'strength'];
      fields.forEach(f => {
        const inp = form?.querySelector(`[name="class-${f}"]`);
        if (inp) inp.value = cls[f] || '';
      });
    } else {
      form?.reset();
      const idField = form?.querySelector('[name="class-id"]');
      if (idField) idField.value = '';
    }
    this.openModal('classModal');
  },

  saveClass() {
    const form = document.querySelector('#classModal form');
    if (!form) return;
    const id = form.querySelector('[name="class-id"]')?.value || form.querySelector('[name="class-name"]')?.value || '';
    const data = {
      id: id,
      name: form.querySelector('[name="class-name"]')?.value || id,
      section: form.querySelector('[name="class-section"]')?.value || '',
      grade: parseInt(form.querySelector('[name="class-grade"]')?.value) || 0,
      classTeacher: form.querySelector('[name="class-classTeacher"]')?.value || '',
      roomNo: form.querySelector('[name="class-roomNo"]')?.value || '',
      strength: parseInt(form.querySelector('[name="class-strength"]')?.value) || 0,
    };
    const idx = MOCK.classes.findIndex(c => c.id === data.id);
    if (idx >= 0) {
      MOCK.classes[idx] = { ...MOCK.classes[idx], ...data };
      this.showToast('Class updated successfully', 'success');
    } else {
      MOCK.classes.push(data);
      this.showToast('Class added successfully', 'success');
    }
    this.closeModal('classModal');
    this.loadClasses();
  },

  deleteClass(id) {
    if (!confirm('Are you sure you want to delete this class?')) return;
    MOCK.classes = MOCK.classes.filter(c => c.id !== id);
    this.showToast('Class deleted successfully', 'success');
    this.loadClasses();
  },

  openSubjectModal(mode, data) {
    const modal = document.getElementById('subjectModal');
    if (!modal) return;
    const title = modal.querySelector('.modal-title');
    const form = modal.querySelector('form');
    if (title) title.textContent = mode === 'add' ? 'Add Subject' : 'Edit Subject';
    if (form) form.dataset.mode = mode;
    if (mode === 'edit' && data) {
      const subj = MOCK.subjects.find(s => s.id === data) || data;
      const fields = ['id', 'name', 'code', 'teacher', 'class', 'maxMarks'];
      fields.forEach(f => {
        const inp = form?.querySelector(`[name="subject-${f}"]`);
        if (inp) inp.value = subj[f] || '';
      });
    } else {
      form?.reset();
      const idField = form?.querySelector('[name="subject-id"]');
      if (idField) idField.value = generateId('SUB');
    }
    this.openModal('subjectModal');
  },

  saveSubject() {
    const form = document.querySelector('#subjectModal form');
    if (!form) return;
    const data = {
      id: form.querySelector('[name="subject-id"]')?.value || generateId('SUB'),
      name: form.querySelector('[name="subject-name"]')?.value || '',
      code: form.querySelector('[name="subject-code"]')?.value || '',
      teacher: form.querySelector('[name="subject-teacher"]')?.value || '',
      class: form.querySelector('[name="subject-class"]')?.value || '',
      maxMarks: parseInt(form.querySelector('[name="subject-maxMarks"]')?.value) || 100,
    };
    const idx = MOCK.subjects.findIndex(s => s.id === data.id);
    if (idx >= 0) {
      MOCK.subjects[idx] = { ...MOCK.subjects[idx], ...data };
      this.showToast('Subject updated successfully', 'success');
    } else {
      MOCK.subjects.push(data);
      this.showToast('Subject added successfully', 'success');
    }
    this.closeModal('subjectModal');
    this.loadSubjects();
  },

  deleteSubject(id) {
    if (!confirm('Are you sure you want to delete this subject?')) return;
    MOCK.subjects = MOCK.subjects.filter(s => s.id !== id);
    this.showToast('Subject deleted successfully', 'success');
    this.loadSubjects();
  },

  /* ---- Admin Export ---- */
  exportReport(type) {
    let csv = 'Report,Data\n';
    csv += `Total Students,${MOCK.students.length}\n`;
    csv += `Total Teachers,${MOCK.teachers.length}\n`;
    csv += `Total Classes,${MOCK.classes.length}\n`;
    csv += `Total Subjects,${MOCK.subjects.length}\n\n`;
    csv += `Student Report\n`;
    csv += `ID,Name,Class,Roll No,Gender,Email,Phone\n`;
    MOCK.students.forEach(s => {
      csv += `${s.id},${s.name},${s.class},${s.rollNo},${s.gender},${s.email},${s.phone}\n`;
    });
    csv += `\nTeacher Report\n`;
    csv += `ID,Name,Subject,Class,Email,Phone,Experience\n`;
    MOCK.teachers.forEach(t => {
      csv += `${t.id},${t.name},${t.subject},${t.classAssigned || ''},${t.email},${t.phone},${t.experience}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `EduTrack_Report_${type}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    this.showToast(`${type} report downloaded`, 'success');
  },

  sendNotification() {
    const title = document.getElementById('notifTitle')?.value;
    const message = document.getElementById('notifMessage')?.value;
    const target = document.getElementById('notifTarget')?.value || 'all';
    if (!title || !message) {
      this.showToast('Please fill in all fields', 'error');
      return;
    }
    MOCK.notifications.push({
      id: generateId('NOT'),
      title, message, target,
      date: new Date().toISOString().split('T')[0],
      type: 'info'
    });
    this.showToast('Notification sent successfully', 'success');
    document.getElementById('notifTitle').value = '';
    document.getElementById('notifMessage').value = '';
  },

  /* ---- Admin Charts ---- */
  loadAdminCharts() {
    this.initChart('performanceTrendChart', 'line', {
      labels: MOCK.performanceTrend.map(d => d.month),
      datasets: [{
        label: 'Average Performance %',
        data: MOCK.performanceTrend.map(d => d.avg),
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#4f46e5',
      }]
    });

    const subjAvg = MOCK.subjects.map(sub => {
      const subMarks = MOCK.marks.filter(m => m.subject === sub.name);
      const avg = subMarks.length ? Math.round(subMarks.reduce((s, m) => s + m.marks, 0) / subMarks.length) : 0;
      return { label: sub.name, avg };
    });
    this.initChart('subjectAvgChart', 'bar', {
      labels: subjAvg.map(d => d.label),
      datasets: [{
        label: 'Average Marks',
        data: subjAvg.map(d => d.avg),
        backgroundColor: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
        borderRadius: 6,
      }]
    });

    const gradeDist = { 'A+': 0, 'A': 0, 'B+': 0, 'B': 0, 'C+': 0, 'C': 0, 'D': 0, 'F': 0 };
    MOCK.marks.forEach(m => { if (gradeDist[m.grade] !== undefined) gradeDist[m.grade]++; });
    this.initChart('gradeDistributionChart', 'doughnut', {
      labels: Object.keys(gradeDist),
      datasets: [{
        data: Object.values(gradeDist),
        backgroundColor: ['#22c55e', '#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#f97316', '#ef4444', '#dc2626'],
        borderWidth: 2,
      }]
    });
  },

  chartInstances: {},

  initChart(canvasId, type, data, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    if (this.chartInstances[canvasId]) {
      this.chartInstances[canvasId].destroy();
    }
    try {
      const ctx = canvas.getContext('2d');
      this.chartInstances[canvasId] = new Chart(ctx, {
        type: type,
        data: data,
        options: Object.assign({
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16, font: { size: 11 } } }
          },
          scales: type !== 'doughnut' && type !== 'pie' ? {
            y: { beginAtZero: true, grid: { drawBorder: false } },
            x: { grid: { display: false } }
          } : {}
        }, options || {})
      });
    } catch (e) {
      // Chart.js not loaded yet
    }
  },

  /* ----------------------------------------------------------
     3c. TEACHER DASHBOARD
     ---------------------------------------------------------- */
  switchTeacherSection(section) {
    this.state.currentTeacherSection = section;
    document.querySelectorAll('.teacher-section-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.section === section);
    });
    document.querySelectorAll('.teacher-section-content').forEach(c => {
      c.classList.toggle('active', c.id === 'teacher-' + section);
    });
    switch (section) {
      case 'classes': this.loadTeacherClasses(); break;
      case 'marks': this.loadTeacherMarksView(); break;
      case 'performance': this.loadTeacherPerformance(); break;
      case 'notifications': this.loadTeacherNotifications(); break;
    }
  },

  loadTeacherClasses() {
    const container = document.getElementById('teacherClassCards');
    if (!container) return;
    const assignedClasses = MOCK.classes.filter(c =>
      c.classTeacher && this.state.currentUser &&
      MOCK.teachers.some(t => t.id === this.state.currentUser.id && t.classAssigned === c.id)
    );
    const classes = assignedClasses.length ? assignedClasses : MOCK.classes.slice(0, 2);
    container.innerHTML = classes.map(c => {
      const students = MOCK.students.filter(s => s.class === c.name);
      const avgMarks = students.length ? Math.round(students.reduce((sum, stu) => {
        const marks = MOCK.marks.filter(m => m.studentId === stu.id);
        const total = marks.reduce((s, m) => s + m.marks, 0);
        return sum + (marks.length ? total / marks.length : 0);
      }, 0) / students.length) : 0;
      return `
      <div class="card class-card" onclick="App.loadMarksEntry('${c.id}')">
        <div class="class-card-header">
          <h3>${c.name}</h3>
          <span class="badge badge-primary">${students.length} Students</span>
        </div>
        <div class="class-card-body">
          <p>Class Teacher: ${c.classTeacher}</p>
          <p>Room: ${c.roomNo}</p>
          <p>Average: <strong>${avgMarks}%</strong></p>
        </div>
        <div class="class-card-actions">
          <button class="btn btn-sm btn-primary" onclick="event.stopPropagation();App.loadMarksEntry('${c.id}')">Enter Marks</button>
          <button class="btn btn-sm btn-outline" onclick="event.stopPropagation();App.loadClassPerformance('${c.id}')">View Performance</button>
        </div>
      </div>`;
    }).join('');
  },

  loadMarksEntry(classId) {
    this.switchTeacherSection('marks');
    const container = document.getElementById('teacherMarksEntry');
    if (!container) return;
    const students = MOCK.students.filter(s => s.class === classId || s.classId === classId);
    const subjects = MOCK.subjects.filter(s => s.class === classId);
    const classInfo = MOCK.classes.find(c => c.id === classId) || MOCK.classes.find(c => c.name === classId);

    let html = `<div class="marks-entry-header">
      <h3>Marks Entry - ${classInfo ? classInfo.name : classId}</h3>
      <div class="marks-entry-controls">
        <select id="marksExamType" class="form-select"><option value="Final">Final Exam</option><option value="Midterm">Midterm</option><option value="Quarterly">Quarterly</option></select>
        <select id="marksTerm" class="form-select"><option value="Term 1">Term 1</option><option value="Term 2">Term 2</option></select>
        <button class="btn btn-primary" onclick="App.saveMarks()">Save All Marks</button>
      </div>
    </div>`;

    if (!students.length || !subjects.length) {
      html += '<div class="empty-state">No students or subjects found for this class.</div>';
    } else {
      html += '<div class="marks-table-wrapper"><table class="data-table"><thead><tr><th>Roll No</th><th>Student Name</th>';
      subjects.forEach(sub => { html += `<th>${sub.name} (${sub.maxMarks})</th>`; });
      html += '<th>Total</th><th>Percentage</th><th>Grade</th><th>Action</th></tr></thead><tbody>';

      students.forEach(stu => {
        html += `<tr><td>${stu.rollNo}</td><td>${stu.name}</td>`;
        let totalMarks = 0, totalMax = 0;
        subjects.forEach(sub => {
          const existingMark = MOCK.marks.find(m => m.studentId === stu.id && m.subject === sub.name);
          const val = existingMark ? existingMark.marks : '';
          if (existingMark) { totalMarks += existingMark.marks; totalMax += existingMark.total; }
          html += `<td><input type="number" class="marks-input" data-student="${stu.id}" data-subject="${sub.name}" data-max="${sub.maxMarks}" value="${val}" min="0" max="${sub.maxMarks}" oninput="App.calculateMarksRow(this)"></td>`;
          if (!existingMark) totalMax += sub.maxMarks;
        });
        const pct = totalMax ? Math.round((totalMarks / totalMax) * 100) : 0;
        const grade = calculateGrade(totalMarks || 0, totalMax || 1);
        html += `<td class="marks-total">${totalMarks || ''}</td>`;
        html += `<td class="marks-pct">${pct ? pct + '%' : ''}</td>`;
        html += `<td><span class="grade-badge grade-${grade.toLowerCase().replace('+', 'p')}">${totalMarks ? grade : ''}</span></td>`;
        html += `<td><button class="btn btn-sm btn-outline" onclick="App.addRemark('${stu.id}')">Remark</button></td>`;
        html += '</tr>';
      });
      html += '</tbody></table></div>';
    }
    container.innerHTML = html;
  },

  calculateMarksRow(input) {
    const row = input.closest('tr');
    if (!row) return;
    const inputs = row.querySelectorAll('.marks-input');
    let total = 0, maxTotal = 0;
    inputs.forEach(inp => {
      const val = parseFloat(inp.value) || 0;
      total += val;
      maxTotal += parseFloat(inp.dataset.max) || 100;
    });
    const pct = maxTotal ? Math.round((total / maxTotal) * 100) : 0;
    const grade = calculateGrade(total, maxTotal);
    const totalCell = row.querySelector('.marks-total');
    const pctCell = row.querySelector('.marks-pct');
    const gradeCell = row.querySelector('.grade-badge');
    if (totalCell) totalCell.textContent = total;
    if (pctCell) pctCell.textContent = pct + '%';
    if (gradeCell) {
      gradeCell.textContent = grade;
      gradeCell.className = `grade-badge grade-${grade.toLowerCase().replace('+', 'p')}`;
    }
  },

  saveMarks() {
    const inputs = document.querySelectorAll('.marks-input');
    let saved = 0;
    inputs.forEach(inp => {
      const val = inp.value.trim();
      if (val === '') return;
      const studentId = inp.dataset.student;
      const subject = inp.dataset.subject;
      const maxMarks = parseFloat(inp.dataset.max) || 100;
      const marks = parseFloat(val);
      if (isNaN(marks)) return;
      const examType = document.getElementById('marksExamType')?.value || 'Final';
      const term = document.getElementById('marksTerm')?.value || 'Term 1';
      const existing = MOCK.marks.findIndex(m => m.studentId === studentId && m.subject === subject);
      const grade = calculateGrade(marks, maxMarks);
      if (existing >= 0) {
        MOCK.marks[existing] = { ...MOCK.marks[existing], marks, total: maxMarks, grade, examType, term };
      } else {
        MOCK.marks.push({
          id: generateId('MRK'),
          studentId, classId: MOCK.students.find(s => s.id === studentId)?.class || '',
          subject, marks, total: maxMarks, grade, examType, term, year: 2025,
        });
      }
      saved++;
    });
    this.showToast(`${saved} marks saved successfully`, 'success');
  },

  editMarks(recordId) {
    const record = MOCK.marks.find(m => m.id === recordId);
    if (!record) return;
    const row = document.querySelector(`[data-record="${recordId}"]`)?.closest('tr');
    if (row) {
      const input = row.querySelector('.marks-input');
      if (input) {
        input.focus();
        input.select();
      }
    }
  },

  addRemark(studentId) {
    const student = MOCK.students.find(s => s.id === studentId);
    const remark = prompt(`Add remark for ${student ? student.name : studentId}:`);
    if (remark && remark.trim()) {
      const existing = MOCK.marks.filter(m => m.studentId === studentId);
      existing.forEach(m => {
        if (!m.remarks) m.remarks = [];
        m.remarks.push({ text: remark.trim(), date: new Date().toISOString().split('T')[0] });
      });
      this.showToast('Remark added successfully', 'success');
    }
  },

  loadTeacherMarksView() {
    const container = document.getElementById('teacherMarksView');
    if (!container) return;
    const teacherId = this.state.currentUser?.id;
    const teacher = MOCK.teachers.find(t => t.id === teacherId);
    const classId = teacher ? teacher.classAssigned : '';
    const students = MOCK.students.filter(s => s.class === classId || s.classId === classId);
    const subjects = MOCK.subjects.filter(s => s.class === classId);

    if (!students.length) {
      container.innerHTML = '<div class="empty-state">No marks data available for your classes.</div>';
      return;
    }

    let html = '<div class="marks-table-wrapper"><table class="data-table"><thead><tr><th>Student</th>';
    subjects.forEach(sub => { html += `<th>${sub.name}</th>`; });
    html += '<th>Total</th><th>Percentage</th><th>Grade</th></tr></thead><tbody>';

    students.forEach(stu => {
      html += `<tr><td>${stu.name}</td>`;
      let total = 0, maxTotal = 0;
      subjects.forEach(sub => {
        const mark = MOCK.marks.find(m => m.studentId === stu.id && m.subject === sub.name);
        const val = mark ? mark.marks : '-';
        if (mark) { total += mark.marks; maxTotal += mark.total; }
        html += `<td>${val}</td>`;
      });
      const pct = maxTotal ? Math.round((total / maxTotal) * 100) : 0;
      const grade = calculateGrade(total, maxTotal || 1);
      html += `<td>${total}</td><td>${pct}%</td><td><span class="grade-badge grade-${grade.toLowerCase().replace('+', 'p')}">${grade}</span></td>`;
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    container.innerHTML = html;
  },

  loadClassPerformance(classId) {
    this.switchTeacherSection('performance');
    setTimeout(() => {
      const students = MOCK.students.filter(s => s.class === classId || s.classId === classId);
      const subjects = MOCK.subjects.filter(s => s.class === classId);

      const studentNames = students.map(s => s.name);
      const subjectData = subjects.map(sub => {
        return students.map(stu => {
          const mark = MOCK.marks.find(m => m.studentId === stu.id && m.subject === sub.name);
          return mark ? mark.marks : 0;
        });
      });

      this.initChart('teacherClassChart', 'bar', {
        labels: studentNames,
        datasets: subjects.map((sub, i) => ({
          label: sub.name,
          data: subjectData[i],
          backgroundColor: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'][i % 5],
        }))
      });

      const classAvg = subjects.map(sub => {
        const marks = MOCK.marks.filter(m => m.subject === sub.name && students.some(s => s.id === m.studentId));
        const avg = marks.length ? Math.round(marks.reduce((s, m) => s + m.marks, 0) / marks.length) : 0;
        return avg;
      });
      this.initChart('teacherAvgChart', 'line', {
        labels: subjects.map(s => s.name),
        datasets: [{
          label: 'Class Average',
          data: classAvg,
          borderColor: '#10b981',
          tension: 0.4,
          pointBackgroundColor: '#10b981',
        }]
      });
    }, 200);
  },

  loadTeacherPerformance() {
    const container = document.getElementById('teacherPerformanceContent');
    if (!container) {
      setTimeout(() => this.loadTeacherPerformance(), 300);
      return;
    }
    container.innerHTML = `
      <div class="charts-grid">
        <div class="card"><div class="card-header"><h3>Student Performance Comparison</h3></div><div class="chart-container"><canvas id="teacherClassChart"></canvas></div></div>
        <div class="card"><div class="card-header"><h3>Subject Average</h3></div><div class="chart-container"><canvas id="teacherAvgChart"></canvas></div></div>
      </div>`;
    if (this.state.currentTeacherSection === 'performance') {
      this.loadClassPerformance(MOCK.classes[0]?.id || '10-A');
    }
  },

  loadTeacherNotifications() {
    const container = document.getElementById('teacherNotificationsList');
    if (!container) return;
    const notifs = MOCK.notifications.filter(n => n.target === 'all' || n.target === 'teacher');
    container.innerHTML = notifs.length ? notifs.map(n => `
      <div class="notification-item notification-${n.type}">
        <div class="notif-icon">${n.type === 'success' ? '✓' : n.type === 'warning' ? '⚠' : 'ℹ'}</div>
        <div class="notif-content">
          <h4>${n.title}</h4>
          <p>${n.message}</p>
          <span class="notif-date">${formatDate(n.date)}</span>
        </div>
      </div>
    `).join('') : '<div class="empty-state">No notifications</div>';
  },

  /* ----------------------------------------------------------
     3d. STUDENT DASHBOARD
     ---------------------------------------------------------- */
  switchStudentSection(section) {
    this.state.currentStudentSection = section;
    document.querySelectorAll('.student-section-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.section === section);
    });
    document.querySelectorAll('.student-section-content').forEach(c => {
      c.classList.toggle('active', c.id === 'student-' + section);
    });
    switch (section) {
      case 'results': this.loadStudentResults(); break;
      case 'rankings': this.loadRankings(); break;
      case 'attendance': this.loadStudentAttendance(); break;
      case 'notifications': this.loadStudentNotifications(); break;
    }
  },

  loadStudentResults() {
    const container = document.getElementById('studentResults');
    if (!container) return;
    const studentId = this.state.currentUser?.id;
    const student = MOCK.students.find(s => s.id === studentId);
    if (!student) {
      container.innerHTML = '<div class="empty-state">No results available. Please check your student profile.</div>';
      return;
    }
    const marks = MOCK.marks.filter(m => m.studentId === studentId);
    const totalMarks = marks.reduce((s, m) => s + m.marks, 0);
    const totalMax = marks.reduce((s, m) => s + m.total, 0);
    const pct = totalMax ? Math.round((totalMarks / totalMax) * 100) : 0;
    const grade = calculateGrade(totalMarks, totalMax || 1);
    const rank = calculateRank(MOCK.students, studentId, student.class);

    let html = `
      <div class="result-summary-card">
        <div class="result-student-info">
          <div class="result-avatar">${student.name.charAt(0)}</div>
          <div>
            <h3>${student.name}</h3>
            <p>Class: ${student.class} | Roll No: ${student.rollNo}</p>
            <p>Father: ${student.fatherName} | Mother: ${student.motherName}</p>
          </div>
        </div>
        <div class="result-stats">
          <div class="result-stat"><span class="stat-label">Total Marks</span><span class="stat-value">${totalMarks}/${totalMax}</span></div>
          <div class="result-stat"><span class="stat-label">Percentage</span><span class="stat-value ${pct >= 80 ? 'text-success' : pct >= 60 ? 'text-warning' : 'text-danger'}">${pct}%</span></div>
          <div class="result-stat"><span class="stat-label">Grade</span><span class="stat-value"><span class="grade-badge grade-${grade.toLowerCase().replace('+', 'p')} grade-large">${grade}</span></span></div>
          <div class="result-stat"><span class="stat-label">Class Rank</span><span class="stat-value">#${rank}</span></div>
        </div>
      </div>
      <div class="result-actions">
        <button class="btn btn-primary" onclick="App.downloadPDF()"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"/></svg> Download PDF</button>
      </div>
      <div class="marks-table-wrapper">
      <table class="data-table result-table">
        <thead><tr><th>Subject</th><th>Marks Obtained</th><th>Max Marks</th><th>Percentage</th><th>Grade</th><th>Grade Points</th></tr></thead>
        <tbody>`;
    marks.forEach(m => {
      const subPct = calculatePercentage(m.marks, m.total);
      const gp = getGradePoints(m.grade);
      html += `<tr>
        <td>${m.subject}</td>
        <td>${m.marks}</td>
        <td>${m.total}</td>
        <td>${subPct}%</td>
        <td><span class="grade-badge grade-${m.grade.toLowerCase().replace('+', 'p')}">${m.grade}</span></td>
        <td>${gp}</td>
      </tr>`;
    });
    const totalGp = marks.reduce((s, m) => s + getGradePoints(m.grade), 0);
    const sgpa = marks.length ? (totalGp / marks.length).toFixed(2) : '0.00';
    html += `</tbody></table></div>
      <div class="result-footer">
        <div class="sgpa-display"><strong>SGPA:</strong> ${sgpa}</div>
        <div class="result-remarks">
          <p><strong>Remarks:</strong> ${pct >= 80 ? 'Excellent Performance! Keep it up!' : pct >= 60 ? 'Good Performance! Can improve further.' : pct >= 40 ? 'Satisfactory. Needs more effort.' : 'Needs improvement. Please work harder.'}</p>
        </div>
      </div>`;

    container.innerHTML = html;
  },

  /* ---- PDF Generation ---- */
  downloadPDF() {
    this.showLoading();
    const studentId = this.state.currentUser?.id;
    const student = MOCK.students.find(s => s.id === studentId);
    if (!student || typeof jsPDF === 'undefined') {
      this.hideLoading();
      this.showToast('PDF library not loaded or student not found', 'error');
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - 2 * margin;
    let y = margin;

    const marks = MOCK.marks.filter(m => m.studentId === studentId);
    const totalMarks = marks.reduce((s, m) => s + m.marks, 0);
    const totalMax = marks.reduce((s, m) => s + m.total, 0);
    const pct = totalMax ? Math.round((totalMarks / totalMax) * 100) : 0;
    const grade = calculateGrade(totalMarks, totalMax || 1);
    const rank = calculateRank(MOCK.students, studentId, student.class);

    const drawWatermark = () => {
      doc.saveGraphicsState();
      doc.setFontSize(60);
      doc.setTextColor(230, 230, 230);
      doc.text('EduTrack Pro', pageWidth / 2, pageHeight / 2, { align: 'center', angle: 45, opacity: 0.3 });
      doc.restoreGraphicsState();
    };

    const drawSchoolLogo = (x, y, size) => {
      doc.setDrawColor(79, 70, 229);
      doc.setFillColor(79, 70, 229);
      doc.circle(x + size / 2, y + size / 2, size / 2, 'F');
      doc.setFillColor(255, 255, 255);
      doc.setFontSize(size * 0.4);
      doc.text('E', x + size / 2, y + size / 2 + size * 0.15, { align: 'center' });
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.5);
      doc.line(x + size * 0.3, y + size * 0.3, x + size * 0.7, y + size * 0.7);
      doc.line(x + size * 0.3, y + size * 0.7, x + size * 0.7, y + size * 0.3);
    };

    drawWatermark();

    drawSchoolLogo(margin, y - 5, 20);
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229);
    doc.text('EduTrack Pro', pageWidth / 2, y + 6, { align: 'center' });
    y += 12;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('School of Excellence, Affiliated to CBSE', pageWidth / 2, y, { align: 'center' });
    y += 5;
    doc.text('Sector 62, Noida, Uttar Pradesh - 201309', pageWidth / 2, y, { align: 'center' });
    y += 5;
    doc.text('Phone: +91-120-4567890 | Email: info@edutrackpro.edu.in', pageWidth / 2, y, { align: 'center' });
    y += 12;

    doc.setDrawColor(79, 70, 229);
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageWidth - margin, y);
    y += 8;

    doc.setFontSize(16);
    doc.setTextColor(30, 30, 30);
    doc.text('ACADEMIC REPORT CARD', pageWidth / 2, y, { align: 'center' });
    y += 3;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Academic Year 2025 | Term 1`, pageWidth / 2, y, { align: 'center' });
    y += 12;

    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    const infoX = margin + 5;
    const col1X = margin + 60;
    doc.text(`Student Name:`, infoX, y);
    doc.text(student.name, col1X, y);
    y += 7;
    doc.text(`Father's Name:`, infoX, y);
    doc.text(student.fatherName || 'N/A', col1X, y);
    y += 7;
    doc.text(`Mother's Name:`, infoX, y);
    doc.text(student.motherName || 'N/A', col1X, y);
    y += 7;
    doc.text(`Class:`, infoX, y);
    doc.text(student.class, col1X, y);
    doc.text(`Roll No: ${student.rollNo}`, pageWidth / 2 + 20, y);
    y += 7;
    doc.text(`Date of Birth:`, infoX, y);
    doc.text(student.dob ? formatDate(student.dob) : 'N/A', col1X, y);
    doc.text(`Rank: #${rank}`, pageWidth / 2 + 20, y);
    y += 12;

    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;

    const tableHeaders = ['Subject', 'Marks Obtained', 'Max Marks', 'Percentage', 'Grade', 'Grade Points'];
    const colWidths = [50, 30, 25, 25, 20, 25];
    let tableX = margin;

    doc.setFillColor(79, 70, 229);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    tableHeaders.forEach((h, i) => {
      doc.rect(tableX, y - 4, colWidths[i], 8, 'F');
      doc.text(h, tableX + colWidths[i] / 2, y + 1, { align: 'center' });
      tableX += colWidths[i];
    });
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    marks.forEach((m, idx) => {
      const subPct = calculatePercentage(m.marks, m.total);
      const gp = getGradePoints(m.grade);
      const row = [m.subject, m.marks.toString(), m.total.toString(), subPct + '%', m.grade, gp.toString()];
      tableX = margin;
      if (idx % 2 === 0) {
        doc.setFillColor(245, 245, 250);
        doc.rect(margin, y - 4, contentWidth, 7, 'F');
      }
      doc.setTextColor(50, 50, 50);
      row.forEach((val, i) => {
        doc.text(val, tableX + colWidths[i] / 2, y + 1, { align: 'center' });
        tableX += colWidths[i];
      });
      y += 7;
    });

    y += 4;
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 30, 30);
    doc.text(`Total: ${totalMarks} / ${totalMax}`, margin + 5, y);
    doc.text(`Percentage: ${pct}%`, margin + 65, y);
    doc.text(`Grade: ${grade}`, margin + 115, y);
    const totalGp = marks.reduce((s, m) => s + getGradePoints(m.grade), 0);
    const sgpa = marks.length ? (totalGp / marks.length).toFixed(2) : '0.00';
    doc.text(`SGPA: ${sgpa}`, margin + 155, y);
    y += 12;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(79, 70, 229);
    doc.text('Grade Scale:', margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(80, 80, 80);
    const gradeScale = 'A+: ≥90%  A: ≥80%  B+: ≥70%  B: ≥60%  C+: ≥50%  C: ≥40%  D: ≥33%  F: <33%';
    doc.text(gradeScale, margin, y);
    y += 12;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(50, 50, 50);
    const remark = pct >= 80 ? 'Excellent Performance! Keep up the great work!' :
      pct >= 60 ? 'Good Performance! There is scope for improvement.' :
      pct >= 40 ? 'Satisfactory Performance. Needs more effort.' :
      'Needs significant improvement. Please work harder.';
    doc.text(`Remarks: ${remark}`, margin, y);
    y += 16;

    if (y > pageHeight - 50) {
      doc.addPage();
      y = margin;
    }

    doc.setDrawColor(200, 200, 200);
    doc.line(margin, y, pageWidth - margin, y);
    y += 10;

    const signY = y;
    const signSpacing = (contentWidth - 20) / 4;

    const drawSignature = (x, label) => {
      doc.setDrawColor(50, 50, 50);
      doc.setLineWidth(0.5);
      doc.line(x, signY, x + 40, signY + 10);
      doc.line(x + 5, signY + 2, x + 35, signY + 12);
      doc.line(x + 10, signY + 5, x + 30, signY + 8);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(80, 80, 80);
      doc.text(label, x + 20, signY + 22, { align: 'center' });
    };

    drawSignature(margin + 5, 'Manager');
    drawSignature(margin + 5 + signSpacing, 'Principal');
    drawSignature(margin + 5 + 2 * signSpacing, 'Class Teacher');
    const qrX = margin + 5 + 3 * signSpacing + 10;
    doc.setDrawColor(50, 50, 50);
    doc.setFillColor(255, 255, 255);
    const qrSize = 25;
    doc.rect(qrX, signY - 3, qrSize, qrSize, 'D');
    doc.setFillColor(0, 0, 0);
    const qrStep = qrSize / 9;
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if ((i + j) % 3 === 0 || (i * j) % 5 === 0 || (i === 4 || j === 4)) {
          doc.rect(qrX + i * qrStep, signY - 3 + j * qrStep, qrStep, qrStep, 'F');
        }
      }
    }
    doc.setDrawColor(79, 70, 229);
    doc.setLineWidth(1);
    doc.rect(qrX - 1, signY - 4, qrSize + 2, qrSize + 2, 'S');
    doc.setFontSize(6);
    doc.setTextColor(100, 100, 100);
    doc.text('Scan to Verify', qrX + qrSize / 2, signY + qrSize + 5, { align: 'center' });

    const footerY = pageHeight - 12;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(150, 150, 150);
    doc.text('This is a computer-generated document. Generated by EduTrack Pro School Management System.', pageWidth / 2, footerY, { align: 'center' });
    doc.text(`Generated on: ${new Date().toLocaleString('en-IN')}`, pageWidth / 2, footerY + 4, { align: 'center' });

    doc.save(`EduTrack_Result_${student.name.replace(/\s+/g, '_')}_${student.class}.pdf`);
    this.hideLoading();
    this.showToast('PDF downloaded successfully!', 'success');
  },

  loadRankings() {
    const container = document.getElementById('studentRankings');
    if (!container) return;
    const studentId = this.state.currentUser?.id;
    const student = MOCK.students.find(s => s.id === studentId);
    const classId = student ? student.class : '10-A';
    const classStudents = MOCK.students.filter(s => s.class === classId);
    const ranked = classStudents.map(s => {
      const marks = MOCK.marks.filter(m => m.studentId === s.id);
      const total = marks.reduce((sum, m) => sum + m.marks, 0);
      const maxTotal = marks.reduce((sum, m) => sum + m.total, 0);
      const pct = maxTotal ? Math.round((total / maxTotal) * 100) : 0;
      return { ...s, total, pct };
    }).sort((a, b) => b.total - a.total);

    let html = `
      <div class="rankings-header">
        <h3>Class Rankings - ${classId}</h3>
        <div class="rankings-tabs">
          <button class="btn btn-sm btn-outline active" onclick="this.classList.add('active');this.nextElementSibling.classList.remove('active');App.loadRankings()">Class</button>
          <button class="btn btn-sm btn-outline" onclick="this.classList.add('active');this.previousElementSibling.classList.remove('active')">School</button>
        </div>
      </div>
      <div class="rankings-list">`;
    ranked.forEach((s, i) => {
      const isCurrent = s.id === studentId;
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;
      html += `
      <div class="ranking-card ${isCurrent ? 'current-student' : ''}">
        <div class="rank-position">${medal}</div>
        <div class="rank-avatar">${s.name.charAt(0)}</div>
        <div class="rank-info">
          <h4>${s.name} ${isCurrent ? '(You)' : ''}</h4>
          <p>Roll No: ${s.rollNo}</p>
        </div>
        <div class="rank-stats">
          <span class="rank-marks">${s.total} marks</span>
          <span class="rank-pct">${s.pct}%</span>
        </div>
      </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
  },

  loadStudentAttendance() {
    const container = document.getElementById('studentAttendance');
    if (!container) return;
    container.innerHTML = '<div class="card"><div class="card-header"><h3>Attendance Record</h3></div><div class="chart-container" style="height:300px"><canvas id="attendanceChart"></canvas></div></div>';
    setTimeout(() => {
      this.initChart('attendanceChart', 'bar', {
        labels: MOCK.attendance.map(a => a.month),
        datasets: [{
          label: 'Attendance %',
          data: MOCK.attendance.map(a => a.percentage),
          backgroundColor: '#4f46e5',
          borderRadius: 6,
        }]
      }, {
        scales: { y: { min: 60, max: 100, grid: { drawBorder: false } } }
      });
    }, 200);
  },

  loadStudentNotifications() {
    const container = document.getElementById('studentNotificationsList');
    if (!container) return;
    const notifs = MOCK.notifications.filter(n => n.target === 'all' || n.target === 'student');
    container.innerHTML = notifs.length ? notifs.map(n => `
      <div class="notification-item notification-${n.type}">
        <div class="notif-icon">${n.type === 'success' ? '✓' : n.type === 'warning' ? '⚠' : 'ℹ'}</div>
        <div class="notif-content">
          <h4>${n.title}</h4>
          <p>${n.message}</p>
          <span class="notif-date">${formatDate(n.date)}</span>
        </div>
      </div>
    `).join('') : '<div class="empty-state">No notifications</div>';
  },

  /* ----------------------------------------------------------
     3e. MISC FUNCTIONS
     ---------------------------------------------------------- */
  toggleTheme() {
    this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', this.state.theme);
    localStorage.setItem('edutrack_theme', this.state.theme);
  },

  toggleMobileNav() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('active');
    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) overlay.classList.toggle('active');
  },

  handleGlobalSearch(query) {
    const searchable = document.querySelectorAll('.searchable-item');
    const q = query.toLowerCase().trim();
    searchable.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = !q || text.includes(q) ? '' : 'none';
    });
  },

  showNotifications() {
    this.state.notificationsOpen = !this.state.notificationsOpen;
    const panel = document.getElementById('notificationPanel');
    if (panel) panel.classList.toggle('active');
  },

  toggleProfileMenu() {
    this.state.profileMenuOpen = !this.state.profileMenuOpen;
    const menu = document.getElementById('profileDropdownMenu');
    if (menu) menu.classList.toggle('active');
  },

  toggleLanguage() {
    this.state.lang = this.state.lang === 'en' ? 'hi' : 'en';
    this.showToast(`Language switched to ${this.state.lang === 'en' ? 'English' : 'हिंदी'}`, 'info');
    this.updateUILanguage();
  },

  updateUILanguage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const trans = t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = trans;
      } else {
        el.textContent = trans;
      }
    });
  },

  getClassForClassId(classId) {
    return MOCK.classes.find(c => c.id === classId) || MOCK.classes.find(c => c.name === classId);
  },

  loadDashboardData() {
    this.showLoading();
    setTimeout(() => {
      switch (this.state.role) {
        case 'admin':
          this.loadAdminOverview();
          this.loadAdminCharts();
          break;
        case 'teacher':
          this.loadTeacherClasses();
          this.loadTeacherNotifications();
          break;
        case 'student':
          this.loadStudentResults();
          this.loadStudentNotifications();
          break;
      }
      this.hideLoading();
    }, 500);
  }
};

/* ------------------------------------------------------------
   4. INITIALIZATION
   ------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
