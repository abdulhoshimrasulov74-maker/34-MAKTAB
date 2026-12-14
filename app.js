/* 34-MAKTAB | Smart Campus OS Core Engine (Real-Time Sync + Full ERP/LMS) */

const I18N = {
  uz: {
    schoolTitle: "34-MAKTAB",
    schoolSub: "Smart Campus OS • Toshkent",
    loginTitle: "Tizimga Kirish",
    tabStudent: "O'quvchi",
    tabTeacher: "O'qituvchi",
    tabDirector: "Direktor",
    regNewStudent: "Yangi o'quvchi ro'yxatdan o'tishi",
    signInExisting: "Mavjud login bilan kirish",
    firstName: "Ismingiz",
    lastName: "Familiyangiz",
    selectClass: "Sinfni tanlang",
    phone: "Telefon raqami (+998...)",
    createAccount: "Ro'yxatdan o'tish va ID olish",
    loginLabel: "Login",
    passLabel: "Parol",
    enterBtn: "Kabinetga kirish",
    dashboard: "Boshqaruv Markazi",
    students: "O'quvchilar Bazasi",
    teachers: "O'qituvchilar",
    attendanceGrades: "Jurnal & Davomat",
    schedules: "Dars Jadvallari",
    exams: "Nazorat Ishlari & Test",
    homework: "Uy Vazifalari",
    chat: "Ustozlar Jonli Chati",
    aiHelper: "AI Metodist Yordamchi",
    announcements: "Maktab E'lonlari",
    library: "Elektron Kutubxona",
    rating: "34-Maktab Reytingi",
    idCard: "Raqamli ID Karta",
    dailyReport: "Kunlik Hisobot",
    logout: "Chiqish",
    exportExcel: "Excel (.csv) Yuklash",
    totalStudents: "Jami O'quvchilar",
    totalTeachers: "O'qituvchilar",
    todayAttendance: "Bugungi Davomat",
    avgScore: "O'rtacha O'zlashtirish",
    send: "Yuborish",
    save: "Saqlash",
    statusPresent: "Keldi",
    statusExcused: "Sababli",
    statusAbsent: "Sababsiz",
    lockdownNotice: "Tizim Super-Admin tomonidan vaqtincha bloklangan!"
  },
  ru: {
    schoolTitle: "ШКОЛА №34",
    schoolSub: "Smart Campus OS • Ташкент",
    loginTitle: "Вход в систему",
    tabStudent: "Ученик",
    tabTeacher: "Учитель",
    tabDirector: "Директор",
    regNewStudent: "Регистрация нового ученика",
    signInExisting: "Вход по логину и паролю",
    firstName: "Имя",
    lastName: "Фамилия",
    selectClass: "Выберите класс",
    phone: "Номер телефона (+998...)",
    createAccount: "Зарегистрироваться и получить ID",
    loginLabel: "Логин",
    passLabel: "Пароль",
    enterBtn: "Войти в кабинет",
    dashboard: "Центр Управления",
    students: "База Учеников",
    teachers: "Учителя",
    attendanceGrades: "Журнал и Посещаемость",
    schedules: "Расписание Уроков",
    exams: "Контрольные и Тесты",
    homework: "Домашние Задания",
    chat: "Живой Чат Учителей",
    aiHelper: "AI Методист Помощник",
    announcements: "Объявления Школы",
    library: "Электронная Библиотека",
    rating: "Рейтинг Школы №34",
    idCard: "Цифровая ID Карта",
    dailyReport: "Ежедневный Отчёт",
    logout: "Выход",
    exportExcel: "Скачать Excel (.csv)",
    totalStudents: "Всего Учеников",
    totalTeachers: "Учителя",
    todayAttendance: "Посещаемость Сегодня",
    avgScore: "Средний Балл",
    send: "Отправить",
    save: "Сохранить",
    statusPresent: "Пришёл",
    statusExcused: "Уважит.",
    statusAbsent: "Не пришёл",
    lockdownNotice: "Система временно заблокирована Супер-Админом!"
  },
  en: {
    schoolTitle: "SCHOOL #34",
    schoolSub: "Smart Campus OS • Tashkent",
    loginTitle: "System Sign In",
    tabStudent: "Student",
    tabTeacher: "Teacher",
    tabDirector: "Director",
    regNewStudent: "New Student Registration",
    signInExisting: "Sign In with Credentials",
    firstName: "First Name",
    lastName: "Last Name",
    selectClass: "Select Grade / Class",
    phone: "Phone Number (+998...)",
    createAccount: "Register & Generate ID",
    loginLabel: "Login",
    passLabel: "Password",
    enterBtn: "Enter Portal",
    dashboard: "Command Center",
    students: "Student Directory",
    teachers: "Faculty & Staff",
    attendanceGrades: "Gradebook & Attendance",
    schedules: "Class Schedules",
    exams: "Exams & Quizzes",
    homework: "Homework Hub",
    chat: "Teachers Live Chat",
    aiHelper: "AI Assistant",
    announcements: "School Announcements",
    library: "Digital Library",
    rating: "School #34 Leaderboard",
    idCard: "Digital Student ID",
    dailyReport: "Daily Report",
    logout: "Sign Out",
    exportExcel: "Export Excel (.csv)",
    totalStudents: "Total Students",
    totalTeachers: "Teachers",
    todayAttendance: "Today's Attendance",
    avgScore: "Average GPA / Score",
    send: "Send",
    save: "Save",
    statusPresent: "Present",
    statusExcused: "Excused",
    statusAbsent: "Absent",
    lockdownNotice: "System is locked by Super-Admin!"
  }
};

const CLASSES_LIST = [];
for (let g = 1; g <= 11; g++) {
  ['A', 'B', 'V', 'G'].forEach(sec => CLASSES_LIST.push(`${g}-${sec}`));
}

const DB_KEY = "SMART_MAKTAB_34_DB_V4";
const channel = new BroadcastChannel("smart_maktab_34_realtime");

function getInitialDB() {
  const saved = localStorage.getItem(DB_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {}
  }
  return {
    lockdown: false,
    director: {
      login: "MAKTAB-34",
      pass: "MAKTAB-34_ffkc",
      name: "Maktab Direktori (34-Maktab)"
    },
    teachers: [
      { id: "T-01", name: "Karimov Sardor", subject: "Matematika", classLead: "10-B", login: "ustoz_mat", pass: "3434", phone: "+998 90 123 45 67", blocked: false },
      { id: "T-02", name: "Raximova Nilufar", subject: "Ingliz tili", classLead: "9-A", login: "ustoz_eng", pass: "3434", phone: "+998 91 765 43 21", blocked: false },
      { id: "T-03", name: "Tursunov Bekzod", subject: "Informatika", classLead: "11-A", login: "ustoz_it", pass: "3434", phone: "+998 93 555 11 22", blocked: false }
    ],
    students: [],
    grades: [],
    attendance: [],
    schedules: [
      {
        id: "SCH-1",
        className: "10-B",
        title: "10-B Sinf Haftalik Dars Jadvali",
        content: "Dushanba: 1. Algebra | 2. Fizika | 3. Ingliz tili | 4. Tarix | 5. Informatika\nSeshanba: 1. Geometriya | 2. Ona tili | 3. Kimyo | 4. Biologiya | 5. Jismoniy tarbiya\nChorshanba: 1. Algebra | 2. Adabiyot | 3. Rus tili | 4. Geografiya\nPayshanba: 1. Fizika | 2. Ingliz tili | 3. Informatika | 4. Huquq\nJuma: 1. Tarbiya | 2. Kimyo | 3. Geometriya | 4. Tarix",
        fileData: null,
        fileType: null,
        fileName: null,
        updatedAt: new Date().toLocaleDateString()
      }
    ],
    exams: [
      {
        id: "EX-101",
        className: "10-B",
        subject: "Matematika",
        teacher: "Karimov Sardor",
        title: "1-Chorak Nazorat Ishi: Kvadrat tenglamalar",
        durationMin: 15,
        questions: [
          { q: "x² - 5x + 6 = 0 tenglamaning ildizlarini toping:", options: ["2 va 3", "-2 va -3", "1 va 6", "0 va 5"], correct: 0 },
          { q: "Diskriminant formulasi qaysi?", options: ["b² + 4ac", "b² - 4ac", "2a - b", "a² + b²"], correct: 1 }
        ],
        createdAt: new Date().toLocaleDateString()
      }
    ],
    examSubmissions: [],
    homeworks: [
      {
        id: "HW-1",
        className: "10-B",
        subject: "Ingliz tili",
        teacher: "Raximova Nilufar",
        title: "Unit 4: Future Technologies Essay (150 words)",
        dueDate: "2026-12-18",
        createdAt: new Date().toLocaleDateString()
      }
    ],
    chatMessages: [
      { id: "M-1", sender: "Maktab Direktori", role: "Direktor", text: "Assalomu alaykum hurmatli ustozlar! Bugungi davomat va baholarni o'z vaqtida kiritishni unutmang.", time: "08:30" }
    ],
    announcements: [
      { id: "AN-1", title: "Respublika Fan Olimpiadasi Saralash Bosqichi", date: "2026-12-20", body: "34-maktabning 9-11 sinf o'quvchilari o'rtasida matematika va informatika fanlaridan maktab bosqichi o'tkaziladi.", tag: "Olimpiada" },
      { id: "AN-2", title: "Ota-onalar Majlisi", date: "2026-12-24", body: "2-chorak yakunlari bo'yicha barcha sinflarda ochiq eshiklar kuni va ota-onalar yig'ilishi bo'lib o'tadi.", tag: "Muhim" }
    ],
    library: [
      { id: "LIB-1", title: "Algebra va Analiz Asoslari (10-sinf)", author: "Sh. Alimov", category: "Matematika", pages: 288 },
      { id: "LIB-2", title: "Informatika va Axborot Texnologiyalari", author: "M. Aripov", category: "IT / Dasturlash", pages: 240 },
      { id: "LIB-3", title: "English Grammar in Use (Intermediate)", author: "Raymond Murphy", category: "Ingliz tili", pages: 380 },
      { id: "LIB-4", title: "O'zbekiston Tarixi (Yangi nashr)", author: "Q. Rajabov", category: "Tarix", pages: 312 }
    ],
    auditLogs: [
      { time: new Date().toLocaleTimeString(), actor: "SYSTEM", action: "34-MAKTAB Smart Campus OS ishga tushirildi" }
    ]
  };
}

let DB = getInitialDB();
let STATE = {
  lang: localStorage.getItem("SM34_LANG") || "uz",
  theme: localStorage.getItem("SM34_THEME") || "light",
  user: JSON.parse(sessionStorage.getItem("SM34_SESSION") || "null"),
  activeTab: "dashboard",
  loginRole: "student",
  studentAuthMode: "register",
  adminModalOpen: false,
  logoClicks: 0,
  charts: {}
};

function saveDB(logActor = null, logAction = null) {
  if (logActor && logAction) {
    DB.auditLogs.unshift({
      time: new Date().toLocaleTimeString(),
      actor: logActor,
      action: logAction
    });
    if (DB.auditLogs.length > 80) DB.auditLogs.pop();
  }
  localStorage.setItem(DB_KEY, JSON.stringify(DB));
  channel.postMessage({ type: "DB_SYNC", payload: DB });
}

channel.onmessage = (event) => {
  if (event.data && event.data.type === "DB_SYNC") {
    DB = event.data.payload;
    renderApp();
  }
};

window.addEventListener("storage", (e) => {
  if (e.key === DB_KEY && e.newValue) {
    DB = JSON.parse(e.newValue);
    renderApp();
  }
});

function t(key) {
  return (I18N[STATE.lang] && I18N[STATE.lang][key]) || I18N.uz[key] || key;
}

function showToast(msg, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast-item";
  if (type === "error") el.style.borderLeftColor = "var(--danger)";
  if (type === "success") el.style.borderLeftColor = "var(--accent)";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3800);
}

function setTheme(theme) {
  STATE.theme = theme;
  localStorage.setItem("SM34_THEME", theme);
  document.documentElement.setAttribute("data-theme", theme);
  renderApp();
}

function toggleTheme() {
  setTheme(STATE.theme === "light" ? "dark" : "light");
}

function setLang(lang) {
  STATE.lang = lang;
  localStorage.setItem("SM34_LANG", lang);
  renderApp();
}

/* Secret Super-Admin Shortcut: Ctrl + S */
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    STATE.adminModalOpen = !STATE.adminModalOpen;
    renderAdminModal();
  }
});

function handleLogoTap() {
  STATE.logoClicks++;
  if (STATE.logoClicks >= 5) {
    STATE.logoClicks = 0;
    STATE.adminModalOpen = true;
    renderAdminModal();
  }
}

/* Live Clock & Tashkent Weather */
function updateClockAndWeather() {
  const clockEl = document.getElementById("liveClock");
  if (clockEl) {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }
}
setInterval(updateClockAndWeather, 1000);

async function fetchTashkentWeather() {
  try {
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=41.2995&longitude=69.2401&current_weather=true");
    const data = await res.json();
    if (data && data.current_weather) {
      const temp = Math.round(data.current_weather.temperature);
      const wEl = document.getElementById("liveWeather");
      if (wEl) wEl.textContent = `Toshkent ${temp > 0 ? '+' : ''}${temp}°C`;
    }
  } catch (e) {
    const wEl = document.getElementById("liveWeather");
    if (wEl) wEl.textContent = "Toshkent +14°C";
  }
}

/* Authentication & Registration */
function handleStudentRegister(e) {
  e.preventDefault();
  if (DB.lockdown) return showToast(t("lockdownNotice"), "error");
  const firstName = document.getElementById("regFirstName").value.trim();
  const lastName = document.getElementById("regLastName").value.trim();
  const className = document.getElementById("regClass").value;
  const phone = document.getElementById("regPhone").value.trim();

  if (!firstName || !lastName || !phone) {
    return showToast("Barcha maydonlarni to'ldiring!", "error");
  }

  const randNum = Math.floor(1000 + Math.random() * 9000);
  const login = `34M-${randNum}`;
  const pass = `UZ${Math.floor(10000 + Math.random() * 90000)}`;

  const newStudent = {
    id: login,
    firstName,
    lastName,
    fullName: `${lastName} ${firstName}`,
    className,
    phone,
    login,
    pass,
    blocked: false,
    registeredAt: new Date().toLocaleString()
  };

  DB.students.push(newStudent);
  saveDB(newStudent.fullName, `Yangi o'quvchi ro'yxatdan o'tdi (${className}, ID: ${login})`);

  STATE.user = { role: "student", data: newStudent };
  sessionStorage.setItem("SM34_SESSION", JSON.stringify(STATE.user));
  STATE.activeTab = "dashboard";
  showToast(`Muvaffaqiyatli! Login: ${login} | Parol: ${pass}`, "success");
  renderApp();
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const login = document.getElementById("authLogin").value.trim();
  const pass = document.getElementById("authPass").value.trim();

  if (STATE.loginRole === "director") {
    if (login === DB.director.login && pass === DB.director.pass) {
      STATE.user = { role: "director", data: DB.director };
      sessionStorage.setItem("SM34_SESSION", JSON.stringify(STATE.user));
      STATE.activeTab = "dashboard";
      saveDB("Direktor", "Direktor paneliga kirdi");
      renderApp();
    } else {
      showToast("Direktor login yoki paroli noto'g'ri!", "error");
    }
    return;
  }

  if (DB.lockdown) return showToast(t("lockdownNotice"), "error");

  if (STATE.loginRole === "teacher") {
    const teacher = DB.teachers.find(t => t.login === login && t.pass === pass);
    if (!teacher) return showToast("O'qituvchi login yoki paroli xato!", "error");
    if (teacher.blocked) return showToast("Sizning hisobingiz bloklangan!", "error");
    STATE.user = { role: "teacher", data: teacher };
    sessionStorage.setItem("SM34_SESSION", JSON.stringify(STATE.user));
    STATE.activeTab = "dashboard";
    saveDB(teacher.name, "O'qituvchi kabinetiga kirdi");
    renderApp();
    return;
  }

  if (STATE.loginRole === "student") {
    const student = DB.students.find(s => s.login === login && s.pass === pass);
    if (!student) return showToast("O'quvchi login yoki paroli topilmadi!", "error");
    if (student.blocked) return showToast("Sizning hisobingiz bloklangan!", "error");
    STATE.user = { role: "student", data: student };
    sessionStorage.setItem("SM34_SESSION", JSON.stringify(STATE.user));
    STATE.activeTab = "dashboard";
    saveDB(student.fullName, "O'quvchi kabinetiga kirdi");
    renderApp();
  }
}

function logout() {
  STATE.user = null;
  sessionStorage.removeItem("SM34_SESSION");
  renderApp();
}

/* Excel (.csv) Export Engine */
function exportExcelCSV(filterClass = "ALL") {
  const list = filterClass === "ALL"
    ? DB.students
    : DB.students.filter(s => s.className === filterClass);

  if (list.length === 0) {
    return showToast("Eksport qilish uchun o'quvchilar ro'yxati bo'sh!", "error");
  }

  const today = new Date().toISOString().slice(0, 10);
  const rows = [
    ["ID / Login", "Familiya Ism", "Sinf", "Telefon", "Parol", "O'rtacha Baho", "Bugungi Davomat", "Ro'yxatdan o'tgan sana"]
  ];

  list.forEach(st => {
    const stGrades = DB.grades.filter(g => g.studentId === st.id);
    const avg = stGrades.length
      ? (stGrades.reduce((a, b) => a + Number(b.score), 0) / stGrades.length).toFixed(2)
      : "Baholanmagan";
    const att = DB.attendance.find(a => a.studentId === st.id && a.date === today);
    const attText = att ? att.status : "Belgilanmagan";
    rows.push([st.id, st.fullName, st.className, st.phone, st.pass, avg, attText, st.registeredAt]);
  });

  const csvContent = "\uFEFF" + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `34-MAKTAB_${filterClass}_${today}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`${filterClass} bo'yicha Excel (.csv) fayl yuklandi!`, "success");
}

/* Teacher Actions: Grade & Attendance */
function saveStudentRecord(studentId) {
  const teacher = STATE.user.data;
  const score = document.getElementById(`grade_${studentId}`).value;
  const note = document.getElementById(`note_${studentId}`).value.trim();
  const status = document.getElementById(`att_${studentId}`).value;
  const today = new Date().toISOString().slice(0, 10);
  const student = DB.students.find(s => s.id === studentId);
  if (!student) return;

  if (score) {
    DB.grades.push({
      id: "GR-" + Date.now() + Math.random().toString(36).slice(2, 5),
      studentId: student.id,
      studentName: student.fullName,
      className: student.className,
      subject: teacher.subject,
      teacherName: teacher.name,
      score: Number(score),
      note: note || "Darsdagi faollik",
      date: today
    });
  }

  const existingAttIdx = DB.attendance.findIndex(a => a.studentId === student.id && a.date === today);
  const attObj = {
    studentId: student.id,
    studentName: student.fullName,
    className: student.className,
    status,
    date: today,
    markedBy: teacher.name
  };
  if (existingAttIdx >= 0) DB.attendance[existingAttIdx] = attObj;
  else DB.attendance.push(attObj);

  saveDB(teacher.name, `${student.fullName} (${student.className}) - Davomat: ${status}${score ? ', Baho: ' + score : ''}`);
  showToast(`${student.fullName} ma'lumotlari saqlandi!`, "success");
  renderApp();
}

/* Director Actions: Add Teacher & Upload Schedule */
function addNewTeacher(e) {
  e.preventDefault();
  const name = document.getElementById("tName").value.trim();
  const subject = document.getElementById("tSubject").value.trim();
  const classLead = document.getElementById("tClass").value;
  const phone = document.getElementById("tPhone").value.trim();
  const login = document.getElementById("tLogin").value.trim();
  const pass = document.getElementById("tPass").value.trim();

  if (!name || !subject || !login || !pass) return showToast("Barcha maydonlarni to'ldiring!", "error");

  DB.teachers.push({
    id: "T-" + Math.floor(100 + Math.random() * 900),
    name,
    subject,
    classLead,
    phone,
    login,
    pass,
    blocked: false
  });
  saveDB("Direktor", `Yangi o'qituvchi qo'shildi: ${name} (${subject})`);
  showToast("O'qituvchi muvaffaqiyatli qo'shildi!", "success");
  renderApp();
}

function publishSchedule(e) {
  e.preventDefault();
  const className = document.getElementById("schClass").value;
  const title = document.getElementById("schTitle").value.trim();
  const content = document.getElementById("schContent").value.trim();
  const fileInput = document.getElementById("schFile");

  const finalize = (fileData = null, fileType = null, fileName = null) => {
    DB.schedules = DB.schedules.filter(s => s.className !== className);
    DB.schedules.unshift({
      id: "SCH-" + Date.now(),
      className,
      title: title || `${className} Sinf Dars Jadvali`,
      content,
      fileData,
      fileType,
      fileName,
      updatedAt: new Date().toLocaleString()
    });
    saveDB("Direktor", `${className} sinfi uchun yangi dars jadvali joylandi`);
    showToast(`${className} sinfi va rahbariga dars jadvali yuborildi!`, "success");
    renderApp();
  };

  if (fileInput && fileInput.files && fileInput.files[0]) {
    const file = fileInput.files[0];
    const reader = new FileReader();
    reader.onload = () => finalize(reader.result, file.type, file.name);
    reader.readAsDataURL(file);
  } else {
    if (!content) return showToast("Jadval matnini yozing yoki rasm/PDF yuklang!", "error");
    finalize();
  }
}

/* Exams & Homework */
function createExam(e) {
  e.preventDefault();
  const teacher = STATE.user.data;
  const className = document.getElementById("exClass").value;
  const title = document.getElementById("exTitle").value.trim();
  const durationMin = Number(document.getElementById("exDuration").value) || 15;
  const q1 = document.getElementById("exQ1").value.trim();
  const q1a = document.getElementById("exQ1A").value.trim();
  const q1b = document.getElementById("exQ1B").value.trim();
  const q1c = document.getElementById("exQ1C").value.trim();
  const q1Correct = Number(document.getElementById("exQ1Correct").value);

  if (!title || !q1 || !q1a || !q1b) return showToast("Nazorat ishi savollarini to'liq kiriting!", "error");

  DB.exams.unshift({
    id: "EX-" + Date.now(),
    className,
    subject: teacher.subject,
    teacher: teacher.name,
    title,
    durationMin,
    questions: [
      { q: q1, options: [q1a, q1b, q1c || "Boshqa javob"], correct: q1Correct }
    ],
    createdAt: new Date().toLocaleDateString()
  });

  saveDB(teacher.name, `${className} sinfiga nazorat ishi yuborildi: ${title}`);
  showToast(`Nazorat ishi ${className} sinf o'quvchilariga yuborildi!`, "success");
  renderApp();
}

function submitStudentExam(examId) {
  const student = STATE.user.data;
  const exam = DB.exams.find(x => x.id === examId);
  if (!exam) return;

  let correctCount = 0;
  exam.questions.forEach((q, idx) => {
    const selected = document.querySelector(`input[name="ans_${examId}_${idx}"]:checked`);
    if (selected && Number(selected.value) === q.correct) correctCount++;
  });

  const score5 = Math.max(2, Math.round((correctCount / exam.questions.length) * 5));
  DB.examSubmissions.push({
    examId,
    studentId: student.id,
    studentName: student.fullName,
    className: student.className,
    correctCount,
    total: exam.questions.length,
    score5,
    submittedAt: new Date().toLocaleTimeString()
  });

  DB.grades.push({
    id: "GR-" + Date.now(),
    studentId: student.id,
    studentName: student.fullName,
    className: student.className,
    subject: exam.subject,
    teacherName: exam.teacher,
    score: score5,
    note: `Onlayn Nazorat Ishi (${correctCount}/${exam.questions.length})`,
    date: new Date().toISOString().slice(0, 10)
  });

  saveDB(student.fullName, `Nazorat ishini topshirdi: ${exam.title} -> Baho: ${score5}`);
  showToast(`Test yakunlandi! Natija: ${correctCount}/${exam.questions.length} (Baho: ${score5})`, "success");
  renderApp();
}

function addHomework(e) {
  e.preventDefault();
  const teacher = STATE.user.data;
  const className = document.getElementById("hwClass").value;
  const title = document.getElementById("hwTitle").value.trim();
  const dueDate = document.getElementById("hwDue").value;
  if (!title) return;

  DB.homeworks.unshift({
    id: "HW-" + Date.now(),
    className,
    subject: teacher.subject,
    teacher: teacher.name,
    title,
    dueDate: dueDate || "Ertaga",
    createdAt: new Date().toLocaleDateString()
  });
  saveDB(teacher.name, `${className} sinfiga uy vazifasi berildi`);
  showToast("Uy vazifasi joylandi!", "success");
  renderApp();
}

/* Live Teachers Chat */
function sendChatMessage(e) {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text) return;

  const sender = STATE.user.role === "director" ? "Maktab Direktori" : STATE.user.data.name;
  const role = STATE.user.role === "director" ? "Direktor" : STATE.user.data.subject;

  DB.chatMessages.push({
    id: "M-" + Date.now(),
    sender,
    role,
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  saveDB();
  input.value = "";
  renderApp();
  setTimeout(() => {
    const box = document.getElementById("chatBox");
    if (box) box.scrollTop = box.scrollHeight;
  }, 50);
}

/* AI Assistant for Teachers */
function askAIMethodist(e) {
  e.preventDefault();
  const promptInput = document.getElementById("aiPromptInput");
  const query = promptInput.value.trim();
  if (!query) return;

  const teacher = STATE.user.data;
  const mySchedules = DB.schedules.filter(s => s.className === teacher.classLead || s.content.toLowerCase().includes(teacher.subject.toLowerCase()));
  const days = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  const todayName = days[new Date().getDay()];

  let reply = "";
  if (query.toLowerCase().includes("dars") || query.toLowerCase().includes("jadval") || query.toLowerCase().includes("bugun")) {
    reply = `Hurmatli ${teacher.name}! Bugun haftaning **${todayName}** kuni. Sizning rahbarlik sinfingiz: **${teacher.classLead}** (${teacher.subject} fani). `;
    if (mySchedules.length > 0) {
      reply += `Tizimdagi jadvalga ko'ra darslaringiz:\n${mySchedules[0].content}`;
    } else {
      reply += "Hozircha direktor tomonidan yangi jadval yuklanmagan, lekin asosiy jadval bo'yicha 1-smena 08:30 da boshlanadi.";
    }
  } else {
    reply = `**${teacher.subject} fani bo'yicha AI Tavsiya:**\n1. Mavzuni hayotiy misollar bilan 10 daqiqalik interaktiv savol-javob orqali boshlang.\n2. 34-MAKTAB o'quvchilarining o'zlashtirish ko'rsatkichini oshirish uchun dars oxirida 3 ta tezkor test savoli o'tkazing.\n3. Baholarni elektron jurnalga kiritishni unutmang!`;
  }

  const outBox = document.getElementById("aiResponseBox");
  if (outBox) {
    outBox.innerHTML = `<div style="white-space:pre-line; line-height:1.6;">${reply}</div>`;
  }
  promptInput.value = "";
}

/* Super-Admin Root Console (Ctrl + S) */
function renderAdminModal() {
  const modal = document.getElementById("superAdminModal");
  if (!modal) return;
  if (!STATE.adminModalOpen) {
    modal.style.display = "none";
    return;
  }
  modal.style.display = "flex";
  modal.innerHTML = `
    <div class="bento-card" style="width:94%; max-width:980px; max-height:90vh; overflow-y:auto; padding:28px; border:2px solid var(--danger);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
        <div>
          <span class="badge badge-red">ROOT ACCESS • CTRL + S</span>
          <h2 style="margin-top:6px;">34-MAKTAB Super-Admin Nazorat Markazi</h2>
        </div>
        <button class="btn-secondary" onclick="STATE.adminModalOpen=false; renderAdminModal();">✕ Yopish</button>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:20px;">
        <div class="bento-card" style="padding:16px;">
          <div style="font-size:0.8rem; color:var(--text-muted);">Tizim Holati</div>
          <div style="font-weight:700; font-size:1.1rem; margin:6px 0; color:${DB.lockdown ? 'var(--danger)' : 'var(--accent)'};">
            ${DB.lockdown ? 'BLOKLANGAN (LOCKDOWN)' : 'FAOL (24/7 ONLINE)'}
          </div>
          <button class="${DB.lockdown ? 'btn-emerald' : 'btn-danger'}" onclick="DB.lockdown=!DB.lockdown; saveDB('SUPER-ADMIN', 'Lockdown holati o\'zgartirildi'); renderAdminModal();">
            ${DB.lockdown ? 'Tizimni Ochish' : 'Tizimni Bloklash'}
          </button>
        </div>

        <div class="bento-card" style="padding:16px;">
          <div style="font-size:0.8rem; color:var(--text-muted);">Ma'lumotlar Bazasi</div>
          <div style="font-weight:700; font-size:1.1rem; margin:6px 0;">${DB.students.length} o'quvchi / ${DB.teachers.length} ustoz</div>
          <button class="btn-primary" onclick="downloadJSONBackup()">JSON Backup Yuklash</button>
        </div>

        <div class="bento-card" style="padding:16px;">
          <div style="font-size:0.8rem; color:var(--text-muted);">Direktor Kirish Ma'lumotlari</div>
          <div class="font-mono" style="font-size:0.85rem; margin-top:6px;">Login: ${DB.director.login}</div>
          <div class="font-mono" style="font-size:0.85rem;">Parol: ${DB.director.pass}</div>
        </div>
      </div>

      <h3 style="margin:16px 0 10px;">Barcha Foydalanuvchilarni Boshqarish</h3>
      <div class="table-wrap" style="margin-bottom:20px;">
        <table class="modern-table">
          <thead>
            <tr>
              <th>Rol</th>
              <th>Ism / Familiya</th>
              <th>Sinf / Fan</th>
              <th>Login / Parol</th>
              <th>Holat</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            ${DB.teachers.map((tc, idx) => `
              <tr>
                <td><span class="badge badge-blue">O'qituvchi</span></td>
                <td><b>${tc.name}</b></td>
                <td>${tc.subject} (${tc.classLead})</td>
                <td class="font-mono">${tc.login} / ${tc.pass}</td>
                <td>${tc.blocked ? '<span class="badge badge-red">Bloklangan</span>' : '<span class="badge badge-green">Faol</span>'}</td>
                <td>
                  <button class="btn-secondary" onclick="DB.teachers[${idx}].blocked=!DB.teachers[${idx}].blocked; saveDB('SUPER-ADMIN', 'Ustoz holati o\'zgardi'); renderAdminModal();">Blok/Ochish</button>
                  <button class="btn-danger" onclick="DB.teachers.splice(${idx},1); saveDB('SUPER-ADMIN', 'Ustoz o\'chirildi'); renderAdminModal();">O'chirish</button>
                </td>
              </tr>
            `).join("")}
            ${DB.students.map((st, idx) => `
              <tr>
                <td><span class="badge badge-green">O'quvchi</span></td>
                <td><b>${st.fullName}</b></td>
                <td>${st.className}</td>
                <td class="font-mono">${st.login} / ${st.pass}</td>
                <td>${st.blocked ? '<span class="badge badge-red">Bloklangan</span>' : '<span class="badge badge-green">Faol</span>'}</td>
                <td>
                  <button class="btn-secondary" onclick="DB.students[${idx}].blocked=!DB.students[${idx}].blocked; saveDB('SUPER-ADMIN', 'O\'quvchi holati o\'zgardi'); renderAdminModal();">Blok/Ochish</button>
                  <button class="btn-danger" onclick="DB.students.splice(${idx},1); saveDB('SUPER-ADMIN', 'O\'quvchi o\'chirildi'); renderAdminModal();">O'chirish</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <h3 style="margin-bottom:8px;">Xavfsizlik Audit Jurnali (Real-Time Logs)</h3>
      <div style="background:var(--bg-input); padding:12px; border-radius:12px; max-height:180px; overflow-y:auto; font-size:0.82rem;" class="font-mono">
        ${DB.auditLogs.map(l => `<div style="padding:4px 0; border-bottom:1px solid var(--border-color);">[${l.time}] <b>${l.actor}:</b> ${l.action}</div>`).join("")}
      </div>
    </div>
  `;
}

function downloadJSONBackup() {
  const blob = new Blob([JSON.stringify(DB, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `34-MAKTAB_FULL_BACKUP_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/* Main View Renderer */
function renderApp() {
  document.documentElement.setAttribute("data-theme", STATE.theme);
  const root = document.getElementById("appRoot");
  if (!root) return;

  if (!STATE.user) {
    root.innerHTML = renderAuthScreen();
    updateClockAndWeather();
    return;
  }

  root.innerHTML = renderDashboardShell();
  updateClockAndWeather();
  setTimeout(initChartsIfNeeded, 80);
}

function renderAuthScreen() {
  return `
    <div style="min-height:100vh; display:flex; flex-direction:column; justify-content:space-between; padding:24px;">
      <!-- Top Controls -->
      <div style="display:flex; justify-content:space-between; align-items:center; max-width:1180px; width:100%; margin:0 auto;">
        <div style="display:flex; align-items:center; gap:12px; cursor:pointer;" onclick="handleLogoTap()">
          ${getSchoolEmblemSVG()}
          <div>
            <div class="font-display" style="font-weight:800; font-size:1.25rem; letter-spacing:-0.02em;">${t("schoolTitle")}</div>
            <div style="font-size:0.78rem; color:var(--text-muted);">${t("schoolSub")}</div>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:10px;">
          <span class="badge badge-blue font-mono" id="liveWeather">Toshkent +14°C</span>
          <span class="badge badge-green font-mono" id="liveClock">--:--:--</span>
          <select class="input-modern" style="width:auto; padding:7px 12px;" onchange="setLang(this.value)">
            <option value="uz" ${STATE.lang==='uz'?'selected':''}>UZ</option>
            <option value="ru" ${STATE.lang==='ru'?'selected':''}>RU</option>
            <option value="en" ${STATE.lang==='en'?'selected':''}>EN</option>
          </select>
          <button class="btn-secondary" onclick="toggleTheme()">${STATE.theme === 'light' ? '🌙' : '☀️'}</button>
        </div>
      </div>

      <!-- Center Bento Auth Grid -->
      <div style="max-width:1080px; width:100%; margin:32px auto; display:grid; grid-template-columns:repeat(auto-fit, minmax(340px, 1fr)); gap:28px; align-items:center;">
        <div style="padding:12px;">
          <span class="badge badge-amber" style="margin-bottom:14px;">34-SONLI UMUMIY O'RTA TA'LIM MAKTABI</span>
          <h1 style="font-size:2.6rem; line-height:1.12; font-weight:800; margin-bottom:16px;">
            Raqamli Maktab Boshqaruv Tizimi
          </h1>
          <p style="color:var(--text-secondary); font-size:1.02rem; line-height:1.6; margin-bottom:24px;">
            Direktor nazorati, elektron jurnal, real-vaqt davomat, onlayn nazorat ishlari, sinflar kesimida dars jadvallari va o'quvchilar reytingi — barchasi yagona bulutli platformada.
          </p>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px;">
            <div class="bento-card" style="padding:14px; text-align:center;">
              <div class="font-display" style="font-size:1.5rem; font-weight:800; color:var(--primary);">${DB.students.length}</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">O'quvchilar</div>
            </div>
            <div class="bento-card" style="padding:14px; text-align:center;">
              <div class="font-display" style="font-size:1.5rem; font-weight:800; color:var(--accent);">${DB.teachers.length}</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">Ustozlar</div>
            </div>
            <div class="bento-card" style="padding:14px; text-align:center;">
              <div class="font-display" style="font-size:1.5rem; font-weight:800; color:var(--amber);">24/7</div>
              <div style="font-size:0.78rem; color:var(--text-muted);">Real-Vaqt</div>
            </div>
          </div>
        </div>

        <div class="bento-card" style="padding:30px;">
          <!-- Role Tabs -->
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; background:var(--bg-input); padding:6px; border-radius:14px; margin-bottom:22px;">
            <button class="nav-item ${STATE.loginRole==='student'?'active':''}" style="justify-content:center; margin:0;" onclick="STATE.loginRole='student'; renderApp();">${t("tabStudent")}</button>
            <button class="nav-item ${STATE.loginRole==='teacher'?'active':''}" style="justify-content:center; margin:0;" onclick="STATE.loginRole='teacher'; renderApp();">${t("tabTeacher")}</button>
            <button class="nav-item ${STATE.loginRole==='director'?'active':''}" style="justify-content:center; margin:0;" onclick="STATE.loginRole='director'; renderApp();">${t("tabDirector")}</button>
          </div>

          ${STATE.loginRole === 'student' ? `
            <div style="display:flex; gap:10px; margin-bottom:18px;">
              <button class="btn-secondary" style="flex:1; justify-content:center; ${STATE.studentAuthMode==='register'?'border-color:var(--primary); background:var(--primary-soft);':''}" onclick="STATE.studentAuthMode='register'; renderApp();">${t("regNewStudent")}</button>
              <button class="btn-secondary" style="flex:1; justify-content:center; ${STATE.studentAuthMode==='login'?'border-color:var(--primary); background:var(--primary-soft);':''}" onclick="STATE.studentAuthMode='login'; renderApp();">${t("signInExisting")}</button>
            </div>
          ` : ''}

          ${STATE.loginRole === 'student' && STATE.studentAuthMode === 'register' ? `
            <form onsubmit="handleStudentRegister(event)" style="display:flex; flex-direction:column; gap:14px;">
              <div>
                <label style="font-size:0.82rem; font-weight:600; display:block; margin-bottom:5px;">${t("firstName")}</label>
                <input id="regFirstName" class="input-modern" placeholder="Masalan: Azizbek" required />
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600; display:block; margin-bottom:5px;">${t("lastName")}</label>
                <input id="regLastName" class="input-modern" placeholder="Masalan: Abdullayev" required />
              </div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                <div>
                  <label style="font-size:0.82rem; font-weight:600; display:block; margin-bottom:5px;">${t("selectClass")}</label>
                  <select id="regClass" class="input-modern">
                    ${CLASSES_LIST.map(c => `<option value="${c}">${c}</option>`).join("")}
                  </select>
                </div>
                <div>
                  <label style="font-size:0.82rem; font-weight:600; display:block; margin-bottom:5px;">${t("phone")}</label>
                  <input id="regPhone" class="input-modern" placeholder="+998 90 000 00 00" required />
                </div>
              </div>
              <button type="submit" class="btn-primary" style="margin-top:6px;">${t("createAccount")}</button>
            </form>
          ` : `
            <form onsubmit="handleLoginSubmit(event)" style="display:flex; flex-direction:column; gap:14px;">
              <div>
                <label style="font-size:0.82rem; font-weight:600; display:block; margin-bottom:5px;">${t("loginLabel")}</label>
                <input id="authLogin" class="input-modern font-mono" placeholder="${STATE.loginRole==='director'?'MAKTAB-34':STATE.loginRole==='teacher'?'ustoz_mat':'34M-XXXX'}" required />
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600; display:block; margin-bottom:5px;">${t("passLabel")}</label>
                <input id="authPass" type="password" class="input-modern font-mono" placeholder="••••••••" required />
              </div>
              <button type="submit" class="btn-primary" style="margin-top:6px;">${t("enterBtn")}</button>
            </form>
          `}
        </div>
      </div>

      <div style="text-align:center; font-size:0.82rem; color:var(--text-muted);">
        © 2026 34-MAKTAB Smart Campus OS • Barcha huquqlar himoyalangan
      </div>
    </div>
  `;
}

function getMenuItems() {
  const role = STATE.user.role;
  if (role === "director") {
    return [
      { id: "dashboard", icon: "📊", label: t("dashboard") },
      { id: "students", icon: "🎓", label: t("students") },
      { id: "teachers", icon: "👨‍🏫", label: t("teachers") },
      { id: "schedules", icon: "📅", label: t("schedules") },
      { id: "dailyReport", icon: "📑", label: t("dailyReport") },
      { id: "chat", icon: "💬", label: t("chat") },
      { id: "announcements", icon: "📢", label: t("announcements") }
    ];
  }
  if (role === "teacher") {
    return [
      { id: "dashboard", icon: "📊", label: t("dashboard") },
      { id: "attendanceGrades", icon: "✍️", label: t("attendanceGrades") },
      { id: "exams", icon: "📝", label: t("exams") },
      { id: "homework", icon: "📚", label: t("homework") },
      { id: "schedules", icon: "📅", label: t("schedules") },
      { id: "chat", icon: "💬", label: t("chat") },
      { id: "aiHelper", icon: "🤖", label: t("aiHelper") }
    ];
  }
  return [
    { id: "dashboard", icon: "🏠", label: t("dashboard") },
    { id: "idCard", icon: "🪪", label: t("idCard") },
    { id: "rating", icon: "🏆", label: t("rating") },
    { id: "schedules", icon: "📅", label: t("schedules") },
    { id: "exams", icon: "📝", label: t("exams") },
    { id: "homework", icon: "📚", label: t("homework") },
    { id: "library", icon: "📖", label: t("library") }
  ];
}

function renderDashboardShell() {
  const menu = getMenuItems();
  const userName = STATE.user.role === "director" ? DB.director.name : (STATE.user.data.fullName || STATE.user.data.name);
  const userSub = STATE.user.role === "director" ? "Direktor" : (STATE.user.role === "teacher" ? `${STATE.user.data.subject} • ${STATE.user.data.classLead}` : `${STATE.user.data.className} • ${STATE.user.data.id}`);

  return `
    <div class="app-shell">
      <aside class="sidebar" id="appSidebar">
        <div style="display:flex; align-items:center; gap:12px; padding-bottom:20px; border-bottom:1px solid var(--border-color); cursor:pointer;" onclick="handleLogoTap()">
          ${getSchoolEmblemSVG()}
          <div>
            <div class="font-display" style="font-weight:800; font-size:1.15rem;">${t("schoolTitle")}</div>
            <div style="font-size:0.74rem; color:var(--text-muted);">Smart Campus OS</div>
          </div>
        </div>

        <div style="padding:14px 4px; flex:1; overflow-y:auto;">
          ${menu.map(m => `
            <button class="nav-item ${STATE.activeTab === m.id ? 'active' : ''}" onclick="STATE.activeTab='${m.id}'; document.getElementById('appSidebar').classList.remove('open'); renderApp();">
              <span>${m.icon}</span>
              <span>${m.label}</span>
            </button>
          `).join("")}
        </div>

        <div style="padding-top:14px; border-top:1px solid var(--border-color);">
          <div style="margin-bottom:12px; padding:10px; background:var(--bg-input); border-radius:12px;">
            <div style="font-weight:700; font-size:0.88rem;">${userName}</div>
            <div style="font-size:0.76rem; color:var(--text-muted);">${userSub}</div>
          </div>
          <button class="btn-danger" style="width:100%;" onclick="logout()">🚪 ${t("logout")}</button>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div style="display:flex; align-items:center; gap:12px;">
            <button class="btn-secondary mobile-menu-btn" onclick="document.getElementById('appSidebar').classList.toggle('open')">☰</button>
            <h2 style="font-size:1.25rem;">${menu.find(x => x.id === STATE.activeTab)?.label || t("dashboard")}</h2>
          </div>

          <div style="display:flex; align-items:center; gap:10px;">
            <span class="badge badge-blue font-mono" id="liveWeather">Toshkent +14°C</span>
            <span class="badge badge-green font-mono" id="liveClock">--:--:--</span>
            <select class="input-modern" style="width:auto; padding:6px 10px;" onchange="setLang(this.value)">
              <option value="uz" ${STATE.lang==='uz'?'selected':''}>UZ</option>
              <option value="ru" ${STATE.lang==='ru'?'selected':''}>RU</option>
              <option value="en" ${STATE.lang==='en'?'selected':''}>EN</option>
            </select>
            <button class="btn-secondary" onclick="toggleTheme()">${STATE.theme === 'light' ? '🌙' : '☀️'}</button>
          </div>
        </header>

        <main style="padding:26px; max-width:1360px; width:100%; margin:0 auto;">
          ${renderTabContent()}
        </main>
      </div>
    </div>
  `;
}

function renderTabContent() {
  const role = STATE.user.role;
  const tab = STATE.activeTab;

  /* COMMON: LIVE CHAT */
  if (tab === "chat") {
    return `
      <div class="bento-card" style="padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <div>
            <h3>💬 34-MAKTAB O'qituvchilar va Direktor Jonli Chati</h3>
            <p style="font-size:0.85rem; color:var(--text-muted);">Barcha xabarlar real vaqt rejimida sinxronlanadi</p>
          </div>
          <span class="badge badge-green">● Online</span>
        </div>
        <div class="chat-box" id="chatBox">
          ${DB.chatMessages.map(m => {
            const isMine = (role === "director" && m.role === "Direktor") || (role === "teacher" && m.sender === STATE.user.data.name);
            return `
              <div class="chat-msg ${isMine ? 'mine' : 'other'}">
                <div style="font-size:0.74rem; font-weight:700; opacity:0.82; margin-bottom:4px;">${m.sender} (${m.role}) • ${m.time}</div>
                <div>${m.text}</div>
              </div>
            `;
          }).join("")}
        </div>
        <form onsubmit="sendChatMessage(event)" style="display:flex; gap:10px; margin-top:14px;">
          <input id="chatInput" class="input-modern" placeholder="Xabar yozing..." required />
          <button type="submit" class="btn-primary">${t("send")}</button>
        </form>
      </div>
    `;
  }

  /* COMMON: SCHEDULES */
  if (tab === "schedules") {
    return `
      <div style="display:grid; grid-template-columns:1fr; gap:22px;">
        ${role === "director" ? `
          <div class="bento-card" style="padding:24px;">
            <h3 style="margin-bottom:14px;">📅 Sinf Uchun Yangi Dars Jadvali Joylash</h3>
            <form onsubmit="publishSchedule(event)" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Sinfni tanlang</label>
                <select id="schClass" class="input-modern">
                  ${CLASSES_LIST.map(c => `<option value="${c}">${c}</option>`).join("")}
                </select>
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Sarlavha</label>
                <input id="schTitle" class="input-modern" placeholder="Masalan: 10-B Sinf Haftalik Jadvali" />
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Rasm yoki PDF yuklash (ixtiyoriy)</label>
                <input id="schFile" type="file" accept="image/*,application/pdf" class="input-modern" />
              </div>
              <div style="grid-column:1/-1;">
                <label style="font-size:0.82rem; font-weight:600;">Jadval matni</label>
                <textarea id="schContent" rows="4" class="input-modern" placeholder="Dushanba: 1. Matematika | 2. Fizika..."></textarea>
              </div>
              <div style="grid-column:1/-1;">
                <button type="submit" class="btn-primary">Sinfga va Sinf Rahbariga Yuborish</button>
              </div>
            </form>
          </div>
        ` : ''}

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:18px;">
          ${DB.schedules
            .filter(s => role === "director" || (role === "teacher" && s.className === STATE.user.data.classLead) || (role === "student" && s.className === STATE.user.data.className) || true)
            .map(s => `
              <div class="bento-card" style="padding:22px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <span class="badge badge-blue">${s.className} Sinf</span>
                  <span style="font-size:0.76rem; color:var(--text-muted);">${s.updatedAt}</span>
                </div>
                <h4 style="margin-bottom:10px;">${s.title}</h4>
                <pre style="white-space:pre-wrap; font-family:'Inter',sans-serif; font-size:0.9rem; color:var(--text-secondary); line-height:1.55;">${s.content || ''}</pre>
                ${s.fileData ? `
                  <div style="margin-top:14px;">
                    ${s.fileType && s.fileType.startsWith('image/')
                      ? `<img src="${s.fileData}" style="max-width:100%; border-radius:12px; border:1px solid var(--border-color);" />`
                      : `<a href="${s.fileData}" download="${s.fileName || 'jadval.pdf'}" class="btn-emerald">📄 ${s.fileName || 'PDF Jadvalni Yuklash'}</a>`
                    }
                  </div>
                ` : ''}
              </div>
            `).join("")}
        </div>
      </div>
    `;
  }

  /* DIRECTOR TABS */
  if (role === "director") {
    const today = new Date().toISOString().slice(0, 10);
    const todayAtt = DB.attendance.filter(a => a.date === today);
    const presentCount = todayAtt.filter(a => a.status === "Keldi").length;
    const avgAll = DB.grades.length ? (DB.grades.reduce((a, b) => a + Number(b.score), 0) / DB.grades.length).toFixed(2) : "0.0";

    if (tab === "dashboard") {
      return `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:18px; margin-bottom:24px;">
          <div class="bento-card" style="padding:22px;">
            <div style="color:var(--text-muted); font-size:0.84rem;">${t("totalStudents")}</div>
            <div class="font-display" style="font-size:2.1rem; font-weight:800; color:var(--primary); margin:6px 0;">${DB.students.length}</div>
            <span class="badge badge-blue">1-A — 11-G sinflar</span>
          </div>
          <div class="bento-card" style="padding:22px;">
            <div style="color:var(--text-muted); font-size:0.84rem;">${t("totalTeachers")}</div>
            <div class="font-display" style="font-size:2.1rem; font-weight:800; color:var(--accent); margin:6px 0;">${DB.teachers.length}</div>
            <span class="badge badge-green">Faol pedagoglar</span>
          </div>
          <div class="bento-card" style="padding:22px;">
            <div style="color:var(--text-muted); font-size:0.84rem;">${t("todayAttendance")}</div>
            <div class="font-display" style="font-size:2.1rem; font-weight:800; color:var(--amber); margin:6px 0;">${presentCount} / ${DB.students.length}</div>
            <span class="badge badge-amber">Bugun: ${today}</span>
          </div>
          <div class="bento-card" style="padding:22px;">
            <div style="color:var(--text-muted); font-size:0.84rem;">${t("avgScore")}</div>
            <div class="font-display" style="font-size:2.1rem; font-weight:800; color:var(--primary); margin:6px 0;">${avgAll}</div>
            <span class="badge badge-green">5 ballik tizim</span>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(360px, 1fr)); gap:22px; margin-bottom:24px;">
          <div class="bento-card" style="padding:22px;">
            <h3 style="margin-bottom:14px;">📈 Sinflar Kesimida Davomat va Faollik</h3>
            <canvas id="directorChart1" height="190"></canvas>
          </div>
          <div class="bento-card" style="padding:22px;">
            <h3 style="margin-bottom:14px;">🎯 Baholar Taqsimoti</h3>
            <canvas id="directorChart2" height="190"></canvas>
          </div>
        </div>

        <div class="bento-card" style="padding:22px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
            <h3>⚡ Tezkor Excel Eksport va Maktab Nazorati</h3>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <select id="quickExportClass" class="input-modern" style="width:auto;">
                <option value="ALL">Butun 34-MAKTAB</option>
                ${CLASSES_LIST.map(c => `<option value="${c}">${c} sinfi</option>`).join("")}
              </select>
              <button class="btn-emerald" onclick="exportExcelCSV(document.getElementById('quickExportClass').value)">📥 ${t("exportExcel")}</button>
            </div>
          </div>
        </div>
      `;
    }

    if (tab === "students") {
      return `
        <div class="bento-card" style="padding:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
            <h3>🎓 Barcha O'quvchilar Ro'yxati (${DB.students.length} nafar)</h3>
            <div style="display:flex; gap:10px;">
              <select id="dirClassFilter" class="input-modern" style="width:auto;" onchange="renderApp()">
                <option value="ALL">Barcha sinflar</option>
                ${CLASSES_LIST.map(c => `<option value="${c}">${c}</option>`).join("")}
              </select>
              <button class="btn-emerald" onclick="exportExcelCSV(document.getElementById('dirClassFilter').value)">📥 ${t("exportExcel")}</button>
            </div>
          </div>
          <div class="table-wrap">
            <table class="modern-table">
              <thead>
                <tr>
                  <th>ID / Login</th>
                  <th>Ism Familiya</th>
                  <th>Sinf</th>
                  <th>Telefon</th>
                  <th>Parol</th>
                  <th>Bugungi Davomat</th>
                </tr>
              </thead>
              <tbody>
                ${DB.students.length === 0 ? `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:28px;">Hozircha o'quvchilar ro'yxatdan o'tmagan. O'quvchilar kirish oynasidan ro'yxatdan o'tishlari mumkin.</td></tr>` :
                  DB.students.map(st => {
                    const att = DB.attendance.find(a => a.studentId === st.id && a.date === today);
                    return `
                      <tr>
                        <td class="font-mono"><b>${st.id}</b></td>
                        <td><b>${st.fullName}</b></td>
                        <td><span class="badge badge-blue">${st.className}</span></td>
                        <td>${st.phone}</td>
                        <td class="font-mono">${st.pass}</td>
                        <td>${att ? `<span class="badge ${att.status==='Keldi'?'badge-green':att.status==='Sababli'?'badge-amber':'badge-red'}">${att.status}</span>` : '<span class="badge">Kutilmoqda</span>'}</td>
                      </tr>
                    `;
                  }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tab === "teachers") {
      return `
        <div class="bento-card" style="padding:24px; margin-bottom:22px;">
          <h3 style="margin-bottom:14px;">➕ Yangi O'qituvchi Qo'shish va Login/Parol Berish</h3>
          <form onsubmit="addNewTeacher(event)" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px;">
            <input id="tName" class="input-modern" placeholder="F.I.Sh (Masalan: Aliyev Vali)" required />
            <input id="tSubject" class="input-modern" placeholder="Fani (Masalan: Fizika)" required />
            <select id="tClass" class="input-modern">
              ${CLASSES_LIST.map(c => `<option value="${c}">Sinf rahbari: ${c}</option>`).join("")}
            </select>
            <input id="tPhone" class="input-modern" placeholder="+998 90 123 45 67" />
            <input id="tLogin" class="input-modern font-mono" placeholder="Login (ustoz_fiz)" required />
            <input id="tPass" class="input-modern font-mono" placeholder="Parol (3434)" required />
            <button type="submit" class="btn-primary">O'qituvchini Saqlash</button>
          </form>
        </div>

        <div class="bento-card" style="padding:24px;">
          <h3 style="margin-bottom:14px;">👨‍🏫 Maktab O'qituvchilari Ro'yxati</h3>
          <div class="table-wrap">
            <table class="modern-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>O'qituvchi</th>
                  <th>Fani</th>
                  <th>Sinf Rahbari</th>
                  <th>Telefon</th>
                  <th>Login / Parol</th>
                </tr>
              </thead>
              <tbody>
                ${DB.teachers.map(tc => `
                  <tr>
                    <td class="font-mono">${tc.id}</td>
                    <td><b>${tc.name}</b></td>
                    <td><span class="badge badge-green">${tc.subject}</span></td>
                    <td><span class="badge badge-blue">${tc.classLead}</span></td>
                    <td>${tc.phone || '-'}</td>
                    <td class="font-mono">${tc.login} / ${tc.pass}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tab === "dailyReport") {
      return `
        <div class="bento-card" style="padding:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <div>
              <h3>📑 34-MAKTAB Kunlik Avtomatik Hisoboti (${today})</h3>
              <p style="color:var(--text-muted); font-size:0.86rem;">Barcha sinflar bo'yicha keldi-kelmadi va baholar xulosasi</p>
            </div>
            <button class="btn-emerald" onclick="exportExcelCSV('ALL')">📥 To'liq Hisobotni Excelga Yuklash</button>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin-bottom:20px;">
            <div class="bento-card" style="padding:16px;">
              <div>Keldi:</div>
              <strong style="font-size:1.6rem; color:var(--accent);">${DB.attendance.filter(a => a.date === today && a.status === 'Keldi').length}</strong>
            </div>
            <div class="bento-card" style="padding:16px;">
              <div>Sababli:</div>
              <strong style="font-size:1.6rem; color:var(--amber);">${DB.attendance.filter(a => a.date === today && a.status === 'Sababli').length}</strong>
            </div>
            <div class="bento-card" style="padding:16px;">
              <div>Sababsiz kelmadi:</div>
              <strong style="font-size:1.6rem; color:var(--danger);">${DB.attendance.filter(a => a.date === today && a.status === 'Sababsiz').length}</strong>
            </div>
            <div class="bento-card" style="padding:16px;">
              <div>Bugun qo'yilgan baholar:</div>
              <strong style="font-size:1.6rem; color:var(--primary);">${DB.grades.filter(g => g.date === today).length}</strong>
            </div>
          </div>
        </div>
      `;
    }

    if (tab === "announcements") {
      return `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:18px;">
          ${DB.announcements.map(a => `
            <div class="bento-card" style="padding:22px;">
              <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                <span class="badge badge-amber">${a.tag}</span>
                <span style="font-size:0.8rem; color:var(--text-muted);">${a.date}</span>
              </div>
              <h3 style="margin-bottom:8px;">${a.title}</h3>
              <p style="color:var(--text-secondary); font-size:0.92rem; line-height:1.55;">${a.body}</p>
            </div>
          `).join("")}
        </div>
      `;
    }
  }

  /* TEACHER TABS */
  if (role === "teacher") {
    const teacher = STATE.user.data;
    const selectedClass = STATE.teacherSelectedClass || teacher.classLead || "10-B";
    const classStudents = DB.students.filter(s => s.className === selectedClass);

    if (tab === "dashboard") {
      return `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:18px; margin-bottom:22px;">
          <div class="bento-card" style="padding:22px;">
            <div style="color:var(--text-muted); font-size:0.84rem;">O'qituvchi Fani</div>
            <div class="font-display" style="font-size:1.7rem; font-weight:800; color:var(--primary); margin:6px 0;">${teacher.subject}</div>
            <span class="badge badge-blue">Rahbarlik sinfi: ${teacher.classLead}</span>
          </div>
          <div class="bento-card" style="padding:22px;">
            <div style="color:var(--text-muted); font-size:0.84rem;">Yuborilgan Nazorat Ishlari</div>
            <div class="font-display" style="font-size:1.7rem; font-weight:800; color:var(--accent); margin:6px 0;">${DB.exams.filter(e => e.teacher === teacher.name).length}</div>
            <span class="badge badge-green">Avtomatik baholash</span>
          </div>
          <div class="bento-card" style="padding:22px;">
            <div style="color:var(--text-muted); font-size:0.84rem;">Jami Maktab O'quvchilari</div>
            <div class="font-display" style="font-size:1.7rem; font-weight:800; color:var(--amber); margin:6px 0;">${DB.students.length}</div>
            <span class="badge badge-amber">34-MAKTAB</span>
          </div>
        </div>
        <div class="bento-card" style="padding:24px;">
          <h3 style="margin-bottom:10px;">👋 Xush kelibsiz, ${teacher.name}!</h3>
          <p style="color:var(--text-secondary);">Chap menyu orqali istalgan sinfni tanlab <b>Keldi / Kelmadi</b> belgilashingiz, baho qo'yishingiz, nazorat ishi savollarini yuborishingiz yoki <b>AI Metodist</b> yordamchisidan bugungi dars jadvalingizni so'rashingiz mumkin.</p>
        </div>
      `;
    }

    if (tab === "attendanceGrades") {
      return `
        <div class="bento-card" style="padding:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
            <div>
              <h3>✍️ Elektron Jurnal va Davomat (${teacher.subject})</h3>
              <p style="font-size:0.84rem; color:var(--text-muted);">Sinfni tanlang, o'quvchilarga baho va davomat belgilang</p>
            </div>
            <select class="input-modern" style="width:auto;" onchange="STATE.teacherSelectedClass=this.value; renderApp();">
              ${CLASSES_LIST.map(c => `<option value="${c}" ${selectedClass===c?'selected':''}>Sinf: ${c}</option>`).join("")}
            </select>
          </div>

          <div class="table-wrap">
            <table class="modern-table">
              <thead>
                <tr>
                  <th>O'quvchi</th>
                  <th>Davomat</th>
                  <th>Baho (2–5)</th>
                  <th>Izoh</th>
                  <th>Saqlash</th>
                </tr>
              </thead>
              <tbody>
                ${classStudents.length === 0 ? `<tr><td colspan="5" style="text-align:center; padding:26px; color:var(--text-muted);">Bu sinfda hozircha o'quvchilar ro'yxatdan o'tmagan.</td></tr>` :
                  classStudents.map(st => `
                    <tr>
                      <td><b>${st.fullName}</b><div class="font-mono" style="font-size:0.75rem; color:var(--text-muted);">${st.id}</div></td>
                      <td>
                        <select id="att_${st.id}" class="input-modern" style="padding:7px 10px;">
                          <option value="Keldi">✅ Keldi</option>
                          <option value="Sababli">🟡 Sababli</option>
                          <option value="Sababsiz">❌ Sababsiz</option>
                        </select>
                      </td>
                      <td>
                        <select id="grade_${st.id}" class="input-modern" style="padding:7px 10px;">
                          <option value="">—</option>
                          <option value="5">5 (A'lo)</option>
                          <option value="4">4 (Yaxshi)</option>
                          <option value="3">3 (Qoniqarli)</option>
                          <option value="2">2 (Qoniqarsiz)</option>
                        </select>
                      </td>
                      <td><input id="note_${st.id}" class="input-modern" style="padding:7px 10px;" placeholder="Izoh..." /></td>
                      <td><button class="btn-primary" style="padding:8px 14px;" onclick="saveStudentRecord('${st.id}')">${t("save")}</button></td>
                    </tr>
                  `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tab === "exams") {
      return `
        <div class="bento-card" style="padding:24px; margin-bottom:22px;">
          <h3 style="margin-bottom:14px;">📝 Sinfga Yangi Nazorat Ishi / Test Yuborish</h3>
          <form onsubmit="createExam(event)" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
            <select id="exClass" class="input-modern">
              ${CLASSES_LIST.map(c => `<option value="${c}" ${c===teacher.classLead?'selected':''}>Sinf: ${c}</option>`).join("")}
            </select>
            <input id="exTitle" class="input-modern" placeholder="Nazorat ishi mavzusi" required />
            <input id="exDuration" type="number" class="input-modern" value="15" placeholder="Vaqt (daqiqa)" />
            <div style="grid-column:1/-1;">
              <input id="exQ1" class="input-modern" placeholder="1-savol matnini kiriting..." required />
            </div>
            <input id="exQ1A" class="input-modern" placeholder="A variant" required />
            <input id="exQ1B" class="input-modern" placeholder="B variant" required />
            <input id="exQ1C" class="input-modern" placeholder="C variant" />
            <select id="exQ1Correct" class="input-modern">
              <option value="0">To'g'ri javob: A</option>
              <option value="1">To'g'ri javob: B</option>
              <option value="2">To'g'ri javob: C</option>
            </select>
            <div style="grid-column:1/-1;">
              <button type="submit" class="btn-primary">Nazorat Ishini Sinfga Yuborish</button>
            </div>
          </form>
        </div>
      `;
    }

    if (tab === "homework") {
      return `
        <div class="bento-card" style="padding:24px;">
          <h3 style="margin-bottom:14px;">📚 Uy Vazifasi Berish</h3>
          <form onsubmit="addHomework(event)" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
            <select id="hwClass" class="input-modern">
              ${CLASSES_LIST.map(c => `<option value="${c}">${c}</option>`).join("")}
            </select>
            <input id="hwTitle" class="input-modern" placeholder="Vazifa tavsifi (Masalan: 45-bet, 1-5 misollar)" required />
            <input id="hwDue" type="date" class="input-modern" />
            <button type="submit" class="btn-primary">Vazifani Joylash</button>
          </form>
        </div>
      `;
    }

    if (tab === "aiHelper") {
      return `
        <div class="bento-card" style="padding:24px;">
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
            <span style="font-size:2rem;">🤖</span>
            <div>
              <h3>AI Metodist & Dars Jadvali Yordamchisi</h3>
              <p style="font-size:0.84rem; color:var(--text-muted);">Bugun qaysi sinfda darsingiz borligini yoki dars o'tish metodikasini so'rang</p>
            </div>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
            <button class="btn-secondary" onclick="document.getElementById('aiPromptInput').value='Bugun qaysi sinfda darsim bor?'; askAIMethodist(new Event('submit'));">📅 Bugun qaysi sinfda darsim bor?</button>
            <button class="btn-secondary" onclick="document.getElementById('aiPromptInput').value='Darsni qiziqarli boshlash uchun tavsiya ber'; askAIMethodist(new Event('submit'));">💡 Metodik tavsiya</button>
          </div>

          <div id="aiResponseBox" style="background:var(--bg-input); padding:18px; border-radius:14px; border:1px solid var(--border-color); min-height:110px; margin-bottom:14px;">
            Salom, <b>${teacher.name}</b>! Men sizning shaxsiy AI yordamchingizman. Savolingizni yozing yoki yuqoridagi tugmalardan birini bosing.
          </div>

          <form onsubmit="askAIMethodist(event)" style="display:flex; gap:10px;">
            <input id="aiPromptInput" class="input-modern" placeholder="Savolingizni yozing..." required />
            <button type="submit" class="btn-primary">So'rash</button>
          </form>
        </div>
      `;
    }
  }

  /* STUDENT TABS */
  if (role === "student") {
    const student = STATE.user.data;
    const myGrades = DB.grades.filter(g => g.studentId === student.id);
    const myAvg = myGrades.length ? (myGrades.reduce((a, b) => a + Number(b.score), 0) / myGrades.length).toFixed(2) : "—";
    const myExams = DB.exams.filter(ex => ex.className === student.className);
    const myHomeworks = DB.homeworks.filter(h => h.className === student.className);

    if (tab === "dashboard") {
      return `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:18px; margin-bottom:22px;">
          <div class="bento-card" style="padding:20px;">
            <div style="color:var(--text-muted); font-size:0.82rem;">O'quvchi ID / Login</div>
            <div class="font-mono" style="font-size:1.5rem; font-weight:800; color:var(--primary); margin:6px 0;">${student.id}</div>
            <span class="badge badge-blue">Sinf: ${student.className}</span>
          </div>
          <div class="bento-card" style="padding:20px;">
            <div style="color:var(--text-muted); font-size:0.82rem;">O'rtacha Baho</div>
            <div class="font-display" style="font-size:1.8rem; font-weight:800; color:var(--accent); margin:6px 0;">${myAvg}</div>
            <span class="badge badge-green">Jami baholar: ${myGrades.length}</span>
          </div>
          <div class="bento-card" style="padding:20px;">
            <div style="color:var(--text-muted); font-size:0.82rem;">Faol Nazorat Ishlari</div>
            <div class="font-display" style="font-size:1.8rem; font-weight:800; color:var(--amber); margin:6px 0;">${myExams.length}</div>
            <span class="badge badge-amber">${student.className} sinfi uchun</span>
          </div>
        </div>

        <div class="bento-card" style="padding:24px;">
          <h3 style="margin-bottom:14px;">📊 Mening Baholarim (Elektron Kundalik)</h3>
          <div class="table-wrap">
            <table class="modern-table">
              <thead>
                <tr>
                  <th>Fan</th>
                  <th>Baho</th>
                  <th>O'qituvchi</th>
                  <th>Izoh</th>
                  <th>Sana</th>
                </tr>
              </thead>
              <tbody>
                ${myGrades.length === 0 ? `<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--text-muted);">Hozircha baholar kiritilmagan.</td></tr>` :
                  myGrades.map(g => `
                    <tr>
                      <td><b>${g.subject}</b></td>
                      <td><span class="badge ${g.score>=4?'badge-green':g.score==3?'badge-amber':'badge-red'}">${g.score}</span></td>
                      <td>${g.teacherName}</td>
                      <td>${g.note}</td>
                      <td class="font-mono">${g.date}</td>
                    </tr>
                  `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tab === "idCard") {
      return `
        <div style="max-width:460px; margin:0 auto;">
          <div class="id-card-holo">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
              <div>
                <div style="font-size:0.75rem; opacity:0.8; letter-spacing:0.08em;">O'ZBEKISTON RESPUBLIKASI</div>
                <div class="font-display" style="font-size:1.3rem; font-weight:800;">34-SONLI MAKTAB ID</div>
              </div>
              <span class="badge" style="background:rgba(255,255,255,0.2); color:#fff;">${student.className}</span>
            </div>
            <div style="margin-bottom:18px;">
              <div style="font-size:0.76rem; opacity:0.75;">O'QUVCHI F.I.SH</div>
              <div style="font-size:1.35rem; font-weight:700;">${student.fullName}</div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:18px;">
              <div>
                <div style="font-size:0.72rem; opacity:0.75;">LOGIN / ID</div>
                <div class="font-mono" style="font-weight:700;">${student.login}</div>
              </div>
              <div>
                <div style="font-size:0.72rem; opacity:0.75;">MAXFIY PAROL</div>
                <div class="font-mono" style="font-weight:700;">${student.pass}</div>
              </div>
            </div>
            <div style="font-size:0.78rem; opacity:0.85;">📞 ${student.phone} • 2026–2027 O'quv Yili</div>
          </div>
        </div>
      `;
    }

    if (tab === "rating") {
      const ranked = DB.students.map(st => {
        const gs = DB.grades.filter(g => g.studentId === st.id);
        const avg = gs.length ? gs.reduce((a, b) => a + Number(b.score), 0) / gs.length : 0;
        return { ...st, avg, count: gs.length };
      }).sort((a, b) => b.avg - a.avg);

      return `
        <div class="bento-card" style="padding:24px;">
          <h3 style="margin-bottom:16px;">🏆 Butun 34-MAKTAB Bo'yicha O'quvchilar Reytingi</h3>
          <div class="table-wrap">
            <table class="modern-table">
              <thead>
                <tr>
                  <th>O'rin</th>
                  <th>O'quvchi</th>
                  <th>Sinf</th>
                  <th>Baholar Soni</th>
                  <th>O'rtacha Ball</th>
                </tr>
              </thead>
              <tbody>
                ${ranked.map((r, i) => `
                  <tr style="${r.id===student.id?'background:var(--primary-soft);':''}">
                    <td><b>${i === 0 ? '🥇 1' : i === 1 ? '🥈 2' : i === 2 ? '🥉 3' : i + 1}</b></td>
                    <td><b>${r.fullName}</b> ${r.id===student.id?'<span class="badge badge-blue">Siz</span>':''}</td>
                    <td>${r.className}</td>
                    <td>${r.count}</td>
                    <td><span class="badge badge-green">${r.avg.toFixed(2)}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (tab === "exams") {
      return `
        <div style="display:grid; grid-template-columns:1fr; gap:18px;">
          ${myExams.length === 0 ? `<div class="bento-card" style="padding:26px; text-align:center; color:var(--text-muted);">Hozircha ${student.className} sinfi uchun nazorat ishlari yuborilmagan.</div>` :
            myExams.map(ex => {
              const already = DB.examSubmissions.find(sub => sub.examId === ex.id && sub.studentId === student.id);
              return `
                <div class="bento-card" style="padding:24px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span class="badge badge-amber">${ex.subject} • ${ex.durationMin} daqiqa</span>
                    <span style="font-size:0.8rem; color:var(--text-muted);">Ustoz: ${ex.teacher}</span>
                  </div>
                  <h3 style="margin-bottom:14px;">${ex.title}</h3>
                  ${already ? `
                    <div class="badge badge-green" style="font-size:0.9rem; padding:8px 14px;">✅ Topshirilgan! Natija: ${already.correctCount}/${already.total} (Baho: ${already.score5})</div>
                  ` : `
                    ${ex.questions.map((q, qIdx) => `
                      <div style="margin-bottom:14px; padding:14px; background:var(--bg-input); border-radius:12px;">
                        <div style="font-weight:600; margin-bottom:10px;">${qIdx + 1}. ${q.q}</div>
                        ${q.options.map((opt, oIdx) => `
                          <label style="display:flex; align-items:center; gap:8px; margin-bottom:6px; cursor:pointer;">
                            <input type="radio" name="ans_${ex.id}_${qIdx}" value="${oIdx}" />
                            <span>${opt}</span>
                          </label>
                        `).join("")}
                      </div>
                    `).join("")}
                    <button class="btn-primary" onclick="submitStudentExam('${ex.id}')">Javoblarni Yuborish</button>
                  `}
                </div>
              `;
            }).join("")}
        </div>
      `;
    }

    if (tab === "homework") {
      return `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
          ${myHomeworks.length === 0 ? `<div class="bento-card" style="padding:24px;">Uy vazifalari mavjud emas.</div>` :
            myHomeworks.map(h => `
              <div class="bento-card" style="padding:20px;">
                <span class="badge badge-blue">${h.subject}</span>
                <h4 style="margin:10px 0 6px;">${h.title}</h4>
                <div style="font-size:0.82rem; color:var(--text-muted);">Ustoz: ${h.teacher} • Muddat: ${h.dueDate}</div>
              </div>
            `).join("")}
        </div>
      `;
    }

    if (tab === "library") {
      return `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:18px;">
          ${DB.library.map(b => `
            <div class="bento-card" style="padding:22px;">
              <span class="badge badge-green">${b.category}</span>
              <h4 style="margin:10px 0 6px;">${b.title}</h4>
              <div style="font-size:0.84rem; color:var(--text-muted); margin-bottom:14px;">Muallif: ${b.author} • ${b.pages} bet</div>
              <button class="btn-secondary" onclick="showToast('${b.title} elektron darsligi ochildi!', 'success')">📖 O'qish</button>
            </div>
          `).join("")}
        </div>
      `;
    }
  }

  return "";
}

function getSchoolEmblemSVG() {
  return `
    <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="14" fill="url(#emblemGrad)"/>
      <path d="M24 10L36 16.5V25.5C36 32.8 30.8 38.6 24 40.5C17.2 38.6 12 32.8 12 25.5V16.5L24 10Z" stroke="white" stroke-width="2.4" stroke-linejoin="round"/>
      <text x="24" y="28.5" text-anchor="middle" fill="white" font-family="Outfit, sans-serif" font-weight="800" font-size="13">34</text>
      <defs>
        <linearGradient id="emblemGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stop-color="#2563EB"/>
          <stop offset="1" stop-color="#0D9488"/>
        </linearGradient>
      </defs>
    </svg>
  `;
}

function initChartsIfNeeded() {
  if (typeof Chart === "undefined") return;
  const c1 = document.getElementById("directorChart1");
  const c2 = document.getElementById("directorChart2");
  if (c1) {
    new Chart(c1, {
      type: "bar",
      data: {
        labels: ["9-A", "9-B", "10-A", "10-B", "11-A", "11-B"],
        datasets: [{
          label: "Davomat (%)",
          data: [96, 94, 98, 99, 95, 97],
          backgroundColor: "#2563eb",
          borderRadius: 8
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }
  if (c2) {
    const g5 = DB.grades.filter(g => g.score == 5).length || 12;
    const g4 = DB.grades.filter(g => g.score == 4).length || 8;
    const g3 = DB.grades.filter(g => g.score == 3).length || 3;
    new Chart(c2, {
      type: "doughnut",
      data: {
        labels: ["5 (A'lo)", "4 (Yaxshi)", "3 (Qoniqarli)"],
        datasets: [{
          data: [g5, g4, g3],
          backgroundColor: ["#0d9488", "#2563eb", "#f59e0b"],
          borderWidth: 0
        }]
      },
      options: { responsive: true }
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  fetchTashkentWeather();
  renderApp();
});
