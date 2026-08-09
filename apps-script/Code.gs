// ============================================================
// School Result Management System - Google Apps Script Backend
// ============================================================

const SHEETS = {
  USERS: 'Users',
  STUDENTS: 'Students',
  TEACHERS: 'Teachers',
  CLASSES: 'Classes',
  SUBJECTS: 'Subjects',
  MARKS: 'Marks',
  ATTENDANCE: 'Attendance',
  NOTIFICATIONS: 'Notifications',
  ANNOUNCEMENTS: 'Announcements'
};

const GRADE_SCALE = [
  { min: 90, grade: 'A+', remark: 'Outstanding' },
  { min: 80, grade: 'A', remark: 'Excellent' },
  { min: 70, grade: 'B+', remark: 'Very Good' },
  { min: 60, grade: 'B', remark: 'Good' },
  { min: 50, grade: 'C+', remark: 'Above Average' },
  { min: 40, grade: 'C', remark: 'Average' },
  { min: 33, grade: 'D', remark: 'Below Average' },
  { min: 0, grade: 'F', remark: 'Fail' }
];

const PASS_PERCENTAGE = 33;
const PASS_MARKS = 33;

// ============================================================
// SHEET INITIALIZATION
// ============================================================

function initializeSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetDefs = [
    { name: SHEETS.USERS, headers: ['ID', 'Name', 'Email', 'Password', 'Role', 'Phone', 'Status', 'CreatedAt'] },
    { name: SHEETS.STUDENTS, headers: ['ID', 'AdmissionNo', 'FirstName', 'LastName', 'Email', 'Phone', 'DOB', 'Gender', 'Address', 'ClassId', 'RollNo', 'GuardianName', 'GuardianPhone', 'CreatedAt', 'UpdatedAt'] },
    { name: SHEETS.TEACHERS, headers: ['ID', 'EmployeeCode', 'FirstName', 'LastName', 'Email', 'Phone', 'Subject', 'Qualification', 'AssignedClass', 'JoinedAt', 'CreatedAt', 'UpdatedAt'] },
    { name: SHEETS.CLASSES, headers: ['ID', 'ClassName', 'Section', 'AcademicYear', 'ClassTeacherId', 'Strength', 'CreatedAt'] },
    { name: SHEETS.SUBJECTS, headers: ['ID', 'SubjectName', 'SubjectCode', 'ClassId', 'MaxMarks', 'PassMarks', 'TeacherId', 'CreatedAt'] },
    { name: SHEETS.MARKS, headers: ['ID', 'StudentId', 'SubjectId', 'ClassId', 'ExamType', 'MaxMarks', 'ObtainedMarks', 'Percentage', 'Grade', 'Remarks', 'Term', 'AcademicYear', 'EnteredBy', 'CreatedAt', 'UpdatedAt'] },
    { name: SHEETS.ATTENDANCE, headers: ['ID', 'StudentId', 'ClassId', 'Date', 'Status', 'Remarks', 'MarkedBy', 'CreatedAt'] },
    { name: SHEETS.NOTIFICATIONS, headers: ['ID', 'Title', 'Message', 'Role', 'SentTo', 'SentBy', 'SentAt', 'Status'] },
    { name: SHEETS.ANNOUNCEMENTS, headers: ['ID', 'Title', 'Content', 'PostedBy', 'TargetRole', 'CreatedAt', 'ExpiresAt'] }
  ];
  sheetDefs.forEach(function(def) {
    let sheet = ss.getSheetByName(def.name);
    if (!sheet) {
      sheet = ss.insertSheet(def.name);
      sheet.appendRow(def.headers);
      const range = sheet.getRange(1, 1, 1, def.headers.length);
      range.setBackground('#1a73e8');
      range.setFontColor('#ffffff');
      range.setFontWeight('bold');
      range.setHorizontalAlignment('center');
      sheet.setFrozenRows(1);
    }
  });
}

function getSheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(name);
  if (!sheet) throw new Error('Sheet not found: ' + name);
  return sheet;
}

function generateId_() {
  return Utilities.getUuid();
}

function timestamp_() {
  return new Date().toISOString();
}

function getRowByField_(sheet, headerName, value, headerRow) {
  headerRow = headerRow || 1;
  const headers = sheet.getRange(headerRow, 1, 1, sheet.getLastColumn()).getValues()[0];
  const colIndex = headers.indexOf(headerName);
  if (colIndex === -1) throw new Error('Column not found: ' + headerName);
  const data = sheet.getDataRange().getValues();
  for (let i = headerRow; i < data.length; i++) {
    if (String(data[i][colIndex]) === String(value)) {
      return { row: i + 1, data: data[i], headers: headers };
    }
  }
  return null;
}

function getAllRows_(sheet, headerRow) {
  headerRow = headerRow || 1;
  const range = sheet.getDataRange();
  const values = range.getValues();
  if (values.length < 2) return [];
  const headers = values[headerRow - 1];
  const result = [];
  for (let i = headerRow; i < values.length; i++) {
    const row = values[i];
    if (!row[0]) continue;
    const obj = {};
    headers.forEach(function(h, idx) { obj[h] = row[idx]; });
    result.push(obj);
  }
  return result;
}

function objectToArray_(obj, headers) {
  return headers.map(function(h) { return obj[h] !== undefined ? obj[h] : ''; });
}

function saveRow_(sheet, data, headers) {
  const row = objectToArray_(data, headers);
  sheet.appendRow(row);
  return data;
}

function updateRow_(sheet, rowNum, data, headers) {
  const row = objectToArray_(data, headers);
  const range = sheet.getRange(rowNum, 1, 1, row.length);
  range.setValues([row]);
  return data;
}

function deleteRow_(sheet, rowNum) {
  sheet.deleteRow(rowNum);
}

function validateRequired_(data, fields) {
  fields.forEach(function(f) {
    if (data[f] === undefined || data[f] === null || String(data[f]).trim() === '') {
      throw new Error('Required field missing: ' + f);
    }
  });
}

function hashPassword_(password) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, password)
    .map(function(b) { return ('0' + (b & 0xFF).toString(16)).slice(-2); }).join('');
}

function checkAuth_(email, password) {
  const sheet = getSheet_(SHEETS.USERS);
  const found = getRowByField_(sheet, 'Email', email);
  if (!found) return null;
  const user = {};
  found.headers.forEach(function(h, i) { user[h] = found.data[i]; });
  if (user.Password !== hashPassword_(password)) return null;
  if (user.Status === 'Inactive') return null;
  return user;
}

function getCurrentUserEmail_() {
  const token = ScriptApp.getOAuthToken();
  const response = UrlFetchApp.fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: 'Bearer ' + token }
  });
  const info = JSON.parse(response.getContentText());
  return info.email;
}

// ============================================================
// AUTHENTICATION
// ============================================================

function authenticateUser(email, password) {
  try {
    if (!email || !password) return { success: false, message: 'Email and password required' };
    const user = checkAuth_(email, password);
    if (!user) return { success: false, message: 'Invalid credentials or account inactive' };
    delete user.Password;
    return { success: true, user: user };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function createUser(data) {
  try {
    validateRequired_(data, ['Name', 'Email', 'Password', 'Role']);
    const sheet = getSheet_(SHEETS.USERS);
    const existing = getRowByField_(sheet, 'Email', data.Email);
    if (existing) throw new Error('Email already registered');
    const user = {
      ID: generateId_(),
      Name: data.Name,
      Email: data.Email,
      Password: hashPassword_(data.Password),
      Role: data.Role,
      Phone: data.Phone || '',
      Status: data.Status || 'Active',
      CreatedAt: timestamp_()
    };
    saveRow_(sheet, user, sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]);
    const newUser = JSON.parse(JSON.stringify(user));
    delete newUser.Password;
    return { success: true, user: newUser };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function resetPassword(email) {
  try {
    if (!email) throw new Error('Email required');
    const sheet = getSheet_(SHEETS.USERS);
    const found = getRowByField_(sheet, 'Email', email);
    if (!found) throw new Error('Email not found');
    const tempPassword = Math.random().toString(36).slice(-8);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const pwdCol = headers.indexOf('Password') + 1;
    sheet.getRange(found.row, pwdCol).setValue(hashPassword_(tempPassword));
    sendEmailNotification(email, 'Password Reset - School Result System',
      'Your temporary password is: ' + tempPassword + '\nPlease login and change your password immediately.');
    return { success: true, message: 'Reset link sent to ' + email };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

// ============================================================
// STUDENTS CRUD
// ============================================================

function getStudents() {
  try {
    const sheet = getSheet_(SHEETS.STUDENTS);
    return { success: true, data: getAllRows_(sheet) };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function getStudent(id) {
  try {
    if (!id) throw new Error('Student ID required');
    const sheet = getSheet_(SHEETS.STUDENTS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Student not found');
    const student = {};
    found.headers.forEach(function(h, i) { student[h] = found.data[i]; });
    return { success: true, data: student };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function addStudent(data) {
  try {
    validateRequired_(data, ['FirstName', 'LastName', 'AdmissionNo', 'ClassId']);
    const sheet = getSheet_(SHEETS.STUDENTS);
    const existing = getRowByField_(sheet, 'AdmissionNo', data.AdmissionNo);
    if (existing) throw new Error('Admission number already exists');
    const student = {
      ID: generateId_(),
      AdmissionNo: data.AdmissionNo,
      FirstName: data.FirstName,
      LastName: data.LastName,
      Email: data.Email || '',
      Phone: data.Phone || '',
      DOB: data.DOB || '',
      Gender: data.Gender || '',
      Address: data.Address || '',
      ClassId: data.ClassId,
      RollNo: data.RollNo || '',
      GuardianName: data.GuardianName || '',
      GuardianPhone: data.GuardianPhone || '',
      CreatedAt: timestamp_(),
      UpdatedAt: timestamp_()
    };
    saveRow_(sheet, student, sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]);
    // Update class strength
    updateClassStrength_(data.ClassId);
    return { success: true, data: student };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function updateStudent(id, data) {
  try {
    if (!id) throw new Error('Student ID required');
    const sheet = getSheet_(SHEETS.STUDENTS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Student not found');
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const existing = {};
    found.headers.forEach(function(h, i) { existing[h] = found.data[i]; });
    const oldClassId = existing.ClassId;
    Object.keys(data).forEach(function(k) {
      if (headers.indexOf(k) !== -1 && k !== 'ID' && k !== 'CreatedAt') {
        existing[k] = data[k];
      }
    });
    existing.UpdatedAt = timestamp_();
    updateRow_(sheet, found.row, existing, headers);
    if (oldClassId !== data.ClassId && data.ClassId) {
      updateClassStrength_(oldClassId);
      updateClassStrength_(data.ClassId);
    }
    return { success: true, data: existing };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function deleteStudent(id) {
  try {
    if (!id) throw new Error('Student ID required');
    const sheet = getSheet_(SHEETS.STUDENTS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Student not found');
    const classId = found.data[found.headers.indexOf('ClassId')];
    deleteRow_(sheet, found.row);
    if (classId) updateClassStrength_(classId);
    return { success: true, message: 'Student deleted' };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function getStudentRank(studentId, classId) {
  try {
    if (!studentId || !classId) throw new Error('Student ID and Class ID required');
    const marksSheet = getSheet_(SHEETS.MARKS);
    const allMarks = getAllRows_(marksSheet).filter(function(m) {
      return m.ClassId === classId && m.ExamType === 'Final';
    });
    const totals = {};
    allMarks.forEach(function(m) {
      if (!totals[m.StudentId]) totals[m.StudentId] = { total: 0, count: 0 };
      totals[m.StudentId].total += Number(m.ObtainedMarks) || 0;
      totals[m.StudentId].count++;
    });
    const sorted = Object.keys(totals).sort(function(a, b) {
      return totals[b].total - totals[a].total;
    });
    const rank = sorted.indexOf(studentId) + 1;
    return { success: true, data: { rank: rank, totalStudents: sorted.length, totalMarks: totals[studentId] ? totals[studentId].total : 0 } };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function updateClassStrength_(classId) {
  try {
    if (!classId) return;
    const studentsSheet = getSheet_(SHEETS.STUDENTS);
    const classSheet = getSheet_(SHEETS.CLASSES);
    const allStudents = getAllRows_(studentsSheet);
    const strength = allStudents.filter(function(s) { return s.ClassId === classId; }).length;
    const found = getRowByField_(classSheet, 'ID', classId);
    if (found) {
      const headers = classSheet.getRange(1, 1, 1, classSheet.getLastColumn()).getValues()[0];
      const strengthCol = headers.indexOf('Strength') + 1;
      if (strengthCol > 0) classSheet.getRange(found.row, strengthCol).setValue(strength);
    }
  } catch (e) {
    console.error('Error updating class strength: ' + e.message);
  }
}

// ============================================================
// TEACHERS CRUD
// ============================================================

function getTeachers() {
  try {
    const sheet = getSheet_(SHEETS.TEACHERS);
    return { success: true, data: getAllRows_(sheet) };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function getTeacher(id) {
  try {
    if (!id) throw new Error('Teacher ID required');
    const sheet = getSheet_(SHEETS.TEACHERS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Teacher not found');
    const teacher = {};
    found.headers.forEach(function(h, i) { teacher[h] = found.data[i]; });
    return { success: true, data: teacher };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function addTeacher(data) {
  try {
    validateRequired_(data, ['FirstName', 'LastName', 'Email', 'EmployeeCode']);
    const sheet = getSheet_(SHEETS.TEACHERS);
    const existing = getRowByField_(sheet, 'EmployeeCode', data.EmployeeCode);
    if (existing) throw new Error('Employee code already exists');
    const existingEmail = getRowByField_(sheet, 'Email', data.Email);
    if (existingEmail) throw new Error('Email already exists');
    const teacher = {
      ID: generateId_(),
      EmployeeCode: data.EmployeeCode,
      FirstName: data.FirstName,
      LastName: data.LastName,
      Email: data.Email,
      Phone: data.Phone || '',
      Subject: data.Subject || '',
      Qualification: data.Qualification || '',
      AssignedClass: data.AssignedClass || '',
      JoinedAt: data.JoinedAt || timestamp_().split('T')[0],
      CreatedAt: timestamp_(),
      UpdatedAt: timestamp_()
    };
    saveRow_(sheet, teacher, sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]);
    ensureUserAccount_(teacher);
    return { success: true, data: teacher };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function updateTeacher(id, data) {
  try {
    if (!id) throw new Error('Teacher ID required');
    const sheet = getSheet_(SHEETS.TEACHERS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Teacher not found');
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const existing = {};
    found.headers.forEach(function(h, i) { existing[h] = found.data[i]; });
    Object.keys(data).forEach(function(k) {
      if (headers.indexOf(k) !== -1 && k !== 'ID' && k !== 'CreatedAt') {
        existing[k] = data[k];
      }
    });
    existing.UpdatedAt = timestamp_();
    updateRow_(sheet, found.row, existing, headers);
    return { success: true, data: existing };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function deleteTeacher(id) {
  try {
    if (!id) throw new Error('Teacher ID required');
    const sheet = getSheet_(SHEETS.TEACHERS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Teacher not found');
    deleteRow_(sheet, found.row);
    return { success: true, message: 'Teacher deleted' };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function assignClass(teacherId, classId) {
  try {
    if (!teacherId || !classId) throw new Error('Teacher ID and Class ID required');
    const sheet = getSheet_(SHEETS.TEACHERS);
    const found = getRowByField_(sheet, 'ID', teacherId);
    if (!found) throw new Error('Teacher not found');
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const colIndex = headers.indexOf('AssignedClass') + 1;
    sheet.getRange(found.row, colIndex).setValue(classId);
    return { success: true, message: 'Class assigned to teacher' };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function ensureUserAccount_(teacher) {
  try {
    const userSheet = getSheet_(SHEETS.USERS);
    const existing = getRowByField_(userSheet, 'Email', teacher.Email);
    if (existing) return;
    const tempPassword = Math.random().toString(36).slice(-8);
    const user = {
      ID: generateId_(),
      Name: teacher.FirstName + ' ' + teacher.LastName,
      Email: teacher.Email,
      Password: hashPassword_(tempPassword),
      Role: 'teacher',
      Phone: teacher.Phone || '',
      Status: 'Active',
      CreatedAt: timestamp_()
    };
    saveRow_(userSheet, user, userSheet.getRange(1, 1, 1, userSheet.getLastColumn()).getValues()[0]);
    sendEmailNotification(teacher.Email, 'Account Created - School Result System',
      'Your account has been created.\nEmail: ' + teacher.Email + '\nPassword: ' + tempPassword + '\nPlease login and change your password.');
  } catch (e) {
    console.error('Error creating user account for teacher: ' + e.message);
  }
}

// ============================================================
// CLASSES CRUD
// ============================================================

function getClasses() {
  try {
    const sheet = getSheet_(SHEETS.CLASSES);
    return { success: true, data: getAllRows_(sheet) };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function addClass(data) {
  try {
    validateRequired_(data, ['ClassName', 'Section', 'AcademicYear']);
    const sheet = getSheet_(SHEETS.CLASSES);
    const cls = {
      ID: generateId_(),
      ClassName: data.ClassName,
      Section: data.Section,
      AcademicYear: data.AcademicYear,
      ClassTeacherId: data.ClassTeacherId || '',
      Strength: 0,
      CreatedAt: timestamp_()
    };
    saveRow_(sheet, cls, sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]);
    return { success: true, data: cls };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function updateClass(id, data) {
  try {
    if (!id) throw new Error('Class ID required');
    const sheet = getSheet_(SHEETS.CLASSES);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Class not found');
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const existing = {};
    found.headers.forEach(function(h, i) { existing[h] = found.data[i]; });
    Object.keys(data).forEach(function(k) {
      if (headers.indexOf(k) !== -1 && k !== 'ID' && k !== 'CreatedAt') {
        existing[k] = data[k];
      }
    });
    updateRow_(sheet, found.row, existing, headers);
    return { success: true, data: existing };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function deleteClass(id) {
  try {
    if (!id) throw new Error('Class ID required');
    const sheet = getSheet_(SHEETS.CLASSES);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Class not found');
    deleteRow_(sheet, found.row);
    return { success: true, message: 'Class deleted' };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

// ============================================================
// SUBJECTS CRUD
// ============================================================

function getSubjects() {
  try {
    const sheet = getSheet_(SHEETS.SUBJECTS);
    return { success: true, data: getAllRows_(sheet) };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function addSubject(data) {
  try {
    validateRequired_(data, ['SubjectName', 'SubjectCode', 'ClassId', 'MaxMarks']);
    const sheet = getSheet_(SHEETS.SUBJECTS);
    const subject = {
      ID: generateId_(),
      SubjectName: data.SubjectName,
      SubjectCode: data.SubjectCode,
      ClassId: data.ClassId,
      MaxMarks: Number(data.MaxMarks) || 100,
      PassMarks: data.PassMarks !== undefined ? Number(data.PassMarks) : Math.round((Number(data.MaxMarks) || 100) * 33 / 100),
      TeacherId: data.TeacherId || '',
      CreatedAt: timestamp_()
    };
    saveRow_(sheet, subject, sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]);
    return { success: true, data: subject };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function updateSubject(id, data) {
  try {
    if (!id) throw new Error('Subject ID required');
    const sheet = getSheet_(SHEETS.SUBJECTS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Subject not found');
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const existing = {};
    found.headers.forEach(function(h, i) { existing[h] = found.data[i]; });
    Object.keys(data).forEach(function(k) {
      if (headers.indexOf(k) !== -1 && k !== 'ID' && k !== 'CreatedAt') {
        existing[k] = data[k];
      }
    });
    updateRow_(sheet, found.row, existing, headers);
    return { success: true, data: existing };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function deleteSubject(id) {
  try {
    if (!id) throw new Error('Subject ID required');
    const sheet = getSheet_(SHEETS.SUBJECTS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Subject not found');
    deleteRow_(sheet, found.row);
    return { success: true, message: 'Subject deleted' };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

// ============================================================
// MARKS
// ============================================================

function getMarks(filters) {
  try {
    const sheet = getSheet_(SHEETS.MARKS);
    let all = getAllRows_(sheet);
    if (filters) {
      if (filters.StudentId) all = all.filter(function(m) { return m.StudentId === filters.StudentId; });
      if (filters.ClassId) all = all.filter(function(m) { return m.ClassId === filters.ClassId; });
      if (filters.SubjectId) all = all.filter(function(m) { return m.SubjectId === filters.SubjectId; });
      if (filters.ExamType) all = all.filter(function(m) { return m.ExamType === filters.ExamType; });
      if (filters.Term) all = all.filter(function(m) { return m.Term === filters.Term; });
      if (filters.AcademicYear) all = all.filter(function(m) { return m.AcademicYear === filters.AcademicYear; });
    }
    return { success: true, data: all };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function addMarks(marksArray) {
  try {
    if (!Array.isArray(marksArray) || marksArray.length === 0) throw new Error('Marks array required');
    const sheet = getSheet_(SHEETS.MARKS);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const saved = [];
    marksArray.forEach(function(m) {
      validateRequired_(m, ['StudentId', 'SubjectId', 'ClassId', 'MaxMarks', 'ObtainedMarks']);
      const percentage = calculatePercentage(Number(m.ObtainedMarks), Number(m.MaxMarks));
      const grade = calculateGrade(percentage);
      const passMarks = m.PassMarks !== undefined ? Number(m.PassMarks) : Math.round(Number(m.MaxMarks) * 33 / 100);
      const remarks = Number(m.ObtainedMarks) >= passMarks ? 'Pass' : 'Fail';
      const markEntry = {
        ID: generateId_(),
        StudentId: m.StudentId,
        SubjectId: m.SubjectId,
        ClassId: m.ClassId,
        ExamType: m.ExamType || 'Final',
        MaxMarks: Number(m.MaxMarks),
        ObtainedMarks: Number(m.ObtainedMarks),
        Percentage: percentage,
        Grade: grade,
        Remarks: remarks,
        Term: m.Term || '1',
        AcademicYear: m.AcademicYear || String(new Date().getFullYear()),
        EnteredBy: m.EnteredBy || '',
        CreatedAt: timestamp_(),
        UpdatedAt: timestamp_()
      };
      saveRow_(sheet, markEntry, headers);
      saved.push(markEntry);
    });
    return { success: true, data: saved };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function updateMarks(id, data) {
  try {
    if (!id) throw new Error('Marks ID required');
    const sheet = getSheet_(SHEETS.MARKS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Marks entry not found');
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const existing = {};
    found.headers.forEach(function(h, i) { existing[h] = found.data[i]; });
    Object.keys(data).forEach(function(k) {
      if (headers.indexOf(k) !== -1 && k !== 'ID' && k !== 'CreatedAt') {
        existing[k] = data[k];
      }
    });
    if (data.ObtainedMarks !== undefined || data.MaxMarks !== undefined) {
      const maxM = Number(existing.MaxMarks);
      const obt = Number(existing.ObtainedMarks);
      existing.Percentage = calculatePercentage(obt, maxM);
      existing.Grade = calculateGrade(existing.Percentage);
      const passMarks = existing.PassMarks ? Number(existing.PassMarks) : Math.round(maxM * 33 / 100);
      existing.Remarks = obt >= passMarks ? 'Pass' : 'Fail';
    }
    existing.UpdatedAt = timestamp_();
    updateRow_(sheet, found.row, existing, headers);
    return { success: true, data: existing };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function deleteMarks(id) {
  try {
    if (!id) throw new Error('Marks ID required');
    const sheet = getSheet_(SHEETS.MARKS);
    const found = getRowByField_(sheet, 'ID', id);
    if (!found) throw new Error('Marks entry not found');
    deleteRow_(sheet, found.row);
    return { success: true, message: 'Marks entry deleted' };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function calculateGrade(percentage) {
  const p = Number(percentage);
  if (isNaN(p)) return 'F';
  for (let i = 0; i < GRADE_SCALE.length; i++) {
    if (p >= GRADE_SCALE[i].min) return GRADE_SCALE[i].grade;
  }
  return 'F';
}

function calculatePercentage(obtained, total) {
  if (!total || total === 0) return 0;
  return Math.round((Number(obtained) / Number(total)) * 100 * 100) / 100;
}

// ============================================================
// ATTENDANCE
// ============================================================

function getAttendance(studentId) {
  try {
    if (!studentId) throw new Error('Student ID required');
    const sheet = getSheet_(SHEETS.ATTENDANCE);
    const all = getAllRows_(sheet).filter(function(a) { return a.StudentId === studentId; });
    return { success: true, data: all };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function markAttendance(data) {
  try {
    if (!Array.isArray(data)) data = [data];
    const sheet = getSheet_(SHEETS.ATTENDANCE);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const saved = [];
    data.forEach(function(entry) {
      validateRequired_(entry, ['StudentId', 'ClassId', 'Date', 'Status']);
      const attendance = {
        ID: generateId_(),
        StudentId: entry.StudentId,
        ClassId: entry.ClassId,
        Date: entry.Date,
        Status: entry.Status,
        Remarks: entry.Remarks || '',
        MarkedBy: entry.MarkedBy || '',
        CreatedAt: timestamp_()
      };
      saveRow_(sheet, attendance, headers);
      saved.push(attendance);
    });
    return { success: true, data: saved };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

// ============================================================
// NOTIFICATIONS
// ============================================================

function getNotifications(role) {
  try {
    const sheet = getSheet_(SHEETS.NOTIFICATIONS);
    let all = getAllRows_(sheet);
    if (role && role !== 'all') {
      all = all.filter(function(n) { return n.Role === role || n.Role === 'all'; });
    }
    all.sort(function(a, b) { return String(b.SentAt).localeCompare(String(a.SentAt)); });
    return { success: true, data: all };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function sendNotification(data) {
  try {
    validateRequired_(data, ['Title', 'Message', 'Role']);
    const sheet = getSheet_(SHEETS.NOTIFICATIONS);
    const notification = {
      ID: generateId_(),
      Title: data.Title,
      Message: data.Message,
      Role: data.Role,
      SentTo: data.SentTo || '',
      SentBy: data.SentBy || '',
      SentAt: timestamp_(),
      Status: 'Sent'
    };
    saveRow_(sheet, notification, sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]);
    if (data.SendEmail && data.Role) {
      sendBulkEmailByRole_(data.Role, data.Title, data.Message);
    }
    return { success: true, data: notification };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function sendEmailNotification(email, subject, body) {
  try {
    MailApp.sendEmail(email, subject, body);
    return { success: true };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function sendBulkEmailByRole_(role, subject, body) {
  try {
    const userSheet = getSheet_(SHEETS.USERS);
    const allUsers = getAllRows_(userSheet);
    const targets = role === 'all' ? allUsers : allUsers.filter(function(u) { return u.Role === role; });
    targets.forEach(function(u) {
      if (u.Email) {
        try { MailApp.sendEmail(u.Email, subject, body); } catch (e) {}
      }
    });
  } catch (e) {
    console.error('Bulk email error: ' + e.message);
  }
}

// ============================================================
// ANALYTICS
// ============================================================

function getPerformanceTrend(classId, subjectId) {
  try {
    if (!classId) throw new Error('Class ID required');
    const sheet = getSheet_(SHEETS.MARKS);
    let marks = getAllRows_(sheet).filter(function(m) { return m.ClassId === classId; });
    if (subjectId) marks = marks.filter(function(m) { return m.SubjectId === subjectId; });
    const trend = {};
    marks.forEach(function(m) {
      if (!trend[m.ExamType]) trend[m.ExamType] = { total: 0, count: 0 };
      trend[m.ExamType].total += Number(m.Percentage) || 0;
      trend[m.ExamType].count++;
    });
    const result = [];
    Object.keys(trend).forEach(function(key) {
      result.push({ examType: key, average: Math.round(trend[key].total / trend[key].count * 100) / 100 });
    });
    return { success: true, data: result };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function getSubjectAverages(classId) {
  try {
    if (!classId) throw new Error('Class ID required');
    const sheet = getSheet_(SHEETS.MARKS);
    const marks = getAllRows_(sheet).filter(function(m) { return m.ClassId === classId; });
    const subjects = {};
    marks.forEach(function(m) {
      if (!subjects[m.SubjectId]) subjects[m.SubjectId] = { total: 0, count: 0, maxTotal: 0 };
      subjects[m.SubjectId].total += Number(m.Percentage) || 0;
      subjects[m.SubjectId].count++;
      subjects[m.SubjectId].maxTotal += Number(m.MaxMarks) || 0;
    });
    const result = [];
    Object.keys(subjects).forEach(function(sid) {
      result.push({
        subjectId: sid,
        averagePercentage: Math.round(subjects[sid].total / subjects[sid].count * 100) / 100,
        studentCount: subjects[sid].count
      });
    });
    return { success: true, data: result };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function getGradeDistribution(classId) {
  try {
    if (!classId) throw new Error('Class ID required');
    const sheet = getSheet_(SHEETS.MARKS);
    const marks = getAllRows_(sheet).filter(function(m) { return m.ClassId === classId; });
    const distribution = {};
    GRADE_SCALE.forEach(function(g) { distribution[g.grade] = 0; });
    marks.forEach(function(m) {
      if (distribution[m.Grade] !== undefined) distribution[m.Grade]++;
    });
    return { success: true, data: distribution };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function getTopPerformers(classId, limit) {
  try {
    if (!classId) throw new Error('Class ID required');
    limit = limit || 10;
    const sheet = getSheet_(SHEETS.MARKS);
    const marks = getAllRows_(sheet).filter(function(m) { return m.ClassId === classId && m.ExamType === 'Final'; });
    const totals = {};
    marks.forEach(function(m) {
      if (!totals[m.StudentId]) totals[m.StudentId] = { totalPct: 0, count: 0 };
      totals[m.StudentId].totalPct += Number(m.Percentage) || 0;
      totals[m.StudentId].count++;
    });
    const sorted = Object.keys(totals).sort(function(a, b) {
      return (totals[b].totalPct / totals[b].count) - (totals[a].totalPct / totals[a].count);
    }).slice(0, limit);
    const result = sorted.map(function(sid, idx) {
      return {
        studentId: sid,
        averagePercentage: Math.round(totals[sid].totalPct / totals[sid].count * 100) / 100,
        rank: idx + 1
      };
    });
    return { success: true, data: result };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function getAttendanceStats(classId) {
  try {
    if (!classId) throw new Error('Class ID required');
    const sheet = getSheet_(SHEETS.ATTENDANCE);
    const records = getAllRows_(sheet).filter(function(a) { return a.ClassId === classId; });
    const total = records.length;
    const present = records.filter(function(a) { return a.Status === 'Present'; }).length;
    const absent = records.filter(function(a) { return a.Status === 'Absent'; }).length;
    const leave = records.filter(function(a) { return a.Status === 'Leave'; }).length;
    return {
      success: true,
      data: {
        total: total,
        present: present,
        absent: absent,
        leave: leave,
        presentPercentage: total > 0 ? Math.round(present / total * 10000) / 100 : 0
      }
    };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

// ============================================================
// REPORTS
// ============================================================

function generateResultPDF(studentId) {
  try {
    if (!studentId) throw new Error('Student ID required');

    const studentsSheet = getSheet_(SHEETS.STUDENTS);
    const studentRow = getRowByField_(studentsSheet, 'ID', studentId);
    if (!studentRow) throw new Error('Student not found');
    const student = {};
    studentRow.headers.forEach(function(h, i) { student[h] = studentRow.data[i]; });

    const classesSheet = getSheet_(SHEETS.CLASSES);
    const classRow = getRowByField_(classesSheet, 'ID', student.ClassId);
    const classInfo = {};
    if (classRow) classRow.headers.forEach(function(h, i) { classInfo[h] = classRow.data[i]; });

    const marksSheet = getSheet_(SHEETS.MARKS);
    const allMarks = getAllRows_(marksSheet).filter(function(m) {
      return m.StudentId === studentId && m.ExamType === 'Final';
    });

    const subjectsSheet = getSheet_(SHEETS.SUBJECTS);
    const allSubjects = getAllRows_(subjectsSheet);
    const subjectMap = {};
    allSubjects.forEach(function(s) { subjectMap[s.ID] = s; });

    const marksWithSubjects = allMarks.map(function(m) {
      const sub = subjectMap[m.SubjectId] || {};
      return {
        subjectName: sub.SubjectName || 'N/A',
        subjectCode: sub.SubjectCode || '',
        maxMarks: m.MaxMarks,
        obtained: m.ObtainedMarks,
        percentage: m.Percentage,
        grade: m.Grade,
        remarks: m.Remarks
      };
    });

    let grandTotal = 0, grandMax = 0;
    marksWithSubjects.forEach(function(m) {
      grandTotal += Number(m.obtained) || 0;
      grandMax += Number(m.maxMarks) || 0;
    });
    const overallPct = grandMax > 0 ? Math.round(grandTotal / grandMax * 10000) / 100 : 0;
    const overallGrade = calculateGrade(overallPct);
    const passFail = marksWithSubjects.every(function(m) { return m.remarks === 'Pass'; }) ? 'PASS' : 'FAIL';

    const rankResult = getStudentRank(studentId, student.ClassId);
    const rank = rankResult.success ? rankResult.data.rank : '-';

    const template = HtmlService.createTemplateFromFile('PDF');
    template.student = student;
    template.classInfo = classInfo;
    template.marks = marksWithSubjects;
    template.grandTotal = grandTotal;
    template.grandMax = grandMax;
    template.overallPct = overallPct;
    template.overallGrade = overallGrade;
    template.passFail = passFail;
    template.rank = rank;
    template.totalStudents = rankResult.success ? rankResult.data.totalStudents : 0;
    template.gradeScale = GRADE_SCALE;
    template.generatedAt = timestamp_();
    template.schoolName = 'School Name';
    template.footerText = 'This is a computer-generated document.';

    const html = template.evaluate().getContent();
    const blob = HtmlService.createHtmlOutput(html).getAs('application/pdf');
    blob.setName('Result_' + student.AdmissionNo + '.pdf');
    return { success: true, data: blob };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function generateClassReport(classId) {
  try {
    if (!classId) throw new Error('Class ID required');
    const marksSheet = getSheet_(SHEETS.MARKS);
    const allMarks = getAllRows_(marksSheet).filter(function(m) { return m.ClassId === classId; });
    const subjectsSheet = getSheet_(SHEETS.SUBJECTS);
    const allSubjects = getAllRows_(subjectsSheet);
    const studentsSheet = getSheet_(SHEETS.STUDENTS);
    const allStudents = getAllRows_(studentsSheet).filter(function(s) { return s.ClassId === classId; });

    const studentTotals = {};
    allStudents.forEach(function(s) {
      const sMarks = allMarks.filter(function(m) { return m.StudentId === s.ID; });
      let total = 0, max = 0;
      sMarks.forEach(function(m) { total += Number(m.ObtainedMarks) || 0; max += Number(m.MaxMarks) || 0; });
      studentTotals[s.ID] = { name: s.FirstName + ' ' + s.LastName, total: total, max: max, admissionNo: s.AdmissionNo };
    });

    const sorted = Object.keys(studentTotals).sort(function(a, b) {
      return studentTotals[b].total - studentTotals[a].total;
    });

    const report = sorted.map(function(sid, idx) {
      const st = studentTotals[sid];
      const pct = st.max > 0 ? Math.round(st.total / st.max * 10000) / 100 : 0;
      return {
        rank: idx + 1,
        studentId: sid,
        admissionNo: st.admissionNo,
        name: st.name,
        totalMarks: st.total,
        maxMarks: st.max,
        percentage: pct,
        grade: calculateGrade(pct)
      };
    });

    return { success: true, data: report };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function exportToCSV(sheetName) {
  try {
    if (!sheetName) throw new Error('Sheet name required');
    const sheet = getSheet_(sheetName);
    const range = sheet.getDataRange();
    const values = range.getValues();
    const csv = values.map(function(row) {
      return row.map(function(cell) {
        const s = String(cell);
        if (s.indexOf(',') !== -1 || s.indexOf('"') !== -1 || s.indexOf('\n') !== -1) {
          return '"' + s.replace(/"/g, '""') + '"';
        }
        return s;
      }).join(',');
    }).join('\n');
    const blob = Utilities.newBlob(csv, 'text/csv', sheetName + '.csv');
    return { success: true, data: blob };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

function exportToExcel(sheetName) {
  try {
    if (!sheetName) throw new Error('Sheet name required');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) throw new Error('Sheet not found: ' + sheetName);
    const url = ss.getUrl();
    const id = ss.getId();
    const exportUrl = url.replace(/\/edit.*$/, '/export?format=xlsx&id=' + id + '&sheet=' + encodeURIComponent(sheetName));
    const token = ScriptApp.getOAuthToken();
    const response = UrlFetchApp.fetch(exportUrl, {
      headers: { Authorization: 'Bearer ' + token }
    });
    const blob = response.getBlob();
    blob.setName(sheetName + '.xlsx');
    return { success: true, data: blob };
  } catch (e) {
    return { success: false, message: e.message };
  }
}

// ============================================================
// DO GET / POST (Web App)
// ============================================================

function doGet(e) {
  const path = e && e.parameter && e.parameter.path ? e.parameter.path : 'index';
  if (path === 'pdf-result') {
    const studentId = e.parameter.studentId;
    if (!studentId) return HtmlService.createHtmlOutput('<h3>Student ID required</h3>');
    try {
      const result = generateResultPDF(studentId);
      if (result.success) {
        return HtmlService.createHtmlOutput('<html><body><h3>PDF generated. Check your Google Drive or email.</h3></body></html>');
      }
      return HtmlService.createHtmlOutput('<h3>Error: ' + result.message + '</h3>');
    } catch (err) {
      return HtmlService.createHtmlOutput('<h3>Error: ' + err.message + '</h3>');
    }
  }
  return HtmlService.createHtmlOutput('<h1>School Result Management System</h1><p>Web App is running.</p>');
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (!data.action || !data.payload) {
      return ContentService.createTextOutput(JSON.stringify({ success: false, message: 'action and payload required' }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    let result;
    switch (data.action) {
      case 'authenticate':
        result = authenticateUser(data.payload.email, data.payload.password);
        break;
      case 'createUser':
        result = createUser(data.payload);
        break;
      case 'resetPassword':
        result = resetPassword(data.payload.email);
        break;
      case 'getStudents':
        result = getStudents();
        break;
      case 'getStudent':
        result = getStudent(data.payload.id);
        break;
      case 'addStudent':
        result = addStudent(data.payload);
        break;
      case 'updateStudent':
        result = updateStudent(data.payload.id, data.payload);
        break;
      case 'deleteStudent':
        result = deleteStudent(data.payload.id);
        break;
      case 'getStudentRank':
        result = getStudentRank(data.payload.studentId, data.payload.classId);
        break;
      case 'getTeachers':
        result = getTeachers();
        break;
      case 'getTeacher':
        result = getTeacher(data.payload.id);
        break;
      case 'addTeacher':
        result = addTeacher(data.payload);
        break;
      case 'updateTeacher':
        result = updateTeacher(data.payload.id, data.payload);
        break;
      case 'deleteTeacher':
        result = deleteTeacher(data.payload.id);
        break;
      case 'assignClass':
        result = assignClass(data.payload.teacherId, data.payload.classId);
        break;
      case 'getClasses':
        result = getClasses();
        break;
      case 'addClass':
        result = addClass(data.payload);
        break;
      case 'updateClass':
        result = updateClass(data.payload.id, data.payload);
        break;
      case 'deleteClass':
        result = deleteClass(data.payload.id);
        break;
      case 'getSubjects':
        result = getSubjects();
        break;
      case 'addSubject':
        result = addSubject(data.payload);
        break;
      case 'updateSubject':
        result = updateSubject(data.payload.id, data.payload);
        break;
      case 'deleteSubject':
        result = deleteSubject(data.payload.id);
        break;
      case 'getMarks':
        result = getMarks(data.payload);
        break;
      case 'addMarks':
        result = addMarks(data.payload.marksArray || [data.payload]);
        break;
      case 'updateMarks':
        result = updateMarks(data.payload.id, data.payload);
        break;
      case 'deleteMarks':
        result = deleteMarks(data.payload.id);
        break;
      case 'getAttendance':
        result = getAttendance(data.payload.studentId);
        break;
      case 'markAttendance':
        result = markAttendance(data.payload.entries || data.payload);
        break;
      case 'getNotifications':
        result = getNotifications(data.payload.role);
        break;
      case 'sendNotification':
        result = sendNotification(data.payload);
        break;
      case 'sendEmail':
        result = sendEmailNotification(data.payload.email, data.payload.subject, data.payload.body);
        break;
      case 'getPerformanceTrend':
        result = getPerformanceTrend(data.payload.classId, data.payload.subjectId);
        break;
      case 'getSubjectAverages':
        result = getSubjectAverages(data.payload.classId);
        break;
      case 'getGradeDistribution':
        result = getGradeDistribution(data.payload.classId);
        break;
      case 'getTopPerformers':
        result = getTopPerformers(data.payload.classId, data.payload.limit);
        break;
      case 'getAttendanceStats':
        result = getAttendanceStats(data.payload.classId);
        break;
      case 'generateClassReport':
        result = generateClassReport(data.payload.classId);
        break;
      case 'exportToCSV':
        result = exportToCSV(data.payload.sheetName);
        break;
      case 'exportToExcel':
        result = exportToExcel(data.payload.sheetName);
        break;
      default:
        result = { success: false, message: 'Unknown action: ' + data.action };
    }
    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (e) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, message: e.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ============================================================
// UTILITY: Create sample data for testing
// ============================================================

function createSampleData() {
  initializeSheets();
  const admin = {
    Name: 'Admin',
    Email: 'admin@school.com',
    Password: 'admin123',
    Role: 'admin'
  };
  createUser(admin);
  const classData = addClass({ ClassName: '10', Section: 'A', AcademicYear: '2025-2026' });
  if (classData.success) {
    const classId = classData.data.ID;
    addSubject({ SubjectName: 'Mathematics', SubjectCode: 'MATH101', ClassId: classId, MaxMarks: 100 });
    addSubject({ SubjectName: 'Science', SubjectCode: 'SCI101', ClassId: classId, MaxMarks: 100 });
    addSubject({ SubjectName: 'English', SubjectCode: 'ENG101', ClassId: classId, MaxMarks: 100 });
    const s1 = addStudent({ AdmissionNo: 'S001', FirstName: 'John', LastName: 'Doe', ClassId: classId });
    const s2 = addStudent({ AdmissionNo: 'S002', FirstName: 'Jane', LastName: 'Smith', ClassId: classId });
  }
}
