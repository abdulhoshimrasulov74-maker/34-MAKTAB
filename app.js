const LANGS = {
  uz: {
    brand: "34-MAKTAB",
    sub: "Smart Campus OS • Toshkent",
    student: "O'quvchi",
    teacher: "O'qituvchi",
    director: "Direktor",
    regTitle: "Yangi o'quvchi ro'yxatdan o'tishi",
    loginTitle: "Login va parol bilan kirish",
    firstName: "Ism",
    lastName: "Familiya",
    cls: "Sinf",
    phone: "Telefon raqami",
    regBtn: "Ro'yxatdan o'tish va Login/Parol olish",
    login: "Login",
    pass: "Parol",
    enter: "Kirish",
    dashboard: "Boshqaruv Paneli",
    students: "O'quvchilar",
    teachers: "O'qituvchilar",
    journal: "Jurnal & Davomat",
    schedules: "Dars Jadvallari",
    exams: "Nazorat Ishlari",
    homework: "Uy Vazifalari",
    chat: "Jonli Chat",
    ai: "AI Yordamchi",
    rating: "Reyting",
    idCard: "ID Karta",
    report: "Kunlik Hisobot",
    library: "Kutubxona",
    announcements: "E'lonlar",
    logout: "Chiqish",
    excel: "Excel (.csv) Yuklash"
  },
  ru: {
    brand: "ШКОЛА №34",
    sub: "Smart Campus OS • Ташкент",
    student: "Ученик",
    teacher: "Учитель",
    director: "Директор",
    regTitle: "Регистрация ученика",
    loginTitle: "Вход по логину и паролю",
    firstName: "Имя",
    lastName: "Фамилия",
    cls: "Класс",
    phone: "Телефон",
    regBtn: "Зарегистрироваться и получить ID",
    login: "Логин",
    pass: "Пароль",
    enter: "Войти",
    dashboard: "Панель Управления",
    students: "Ученики",
    teachers: "Учителя",
    journal: "Журнал и Посещаемость",
    schedules: "Расписание",
    exams: "Контрольные",
    homework: "Домашние Задания",
    chat: "Живой Чат",
    ai: "AI Помощник",
    rating: "Рейтинг",
    idCard: "ID Карта",
    report: "Ежедневный Отчёт",
    library: "Библиотека",
    announcements: "Объявления",
    logout: "Выход",
    excel: "Скачать Excel (.csv)"
  },
  en: {
    brand: "SCHOOL #34",
    sub: "Smart Campus OS • Tashkent",
    student: "Student",
    teacher: "Teacher",
    director: "Director",
    regTitle: "New Student Registration",
    loginTitle: "Sign In with Credentials",
    firstName: "First Name",
    lastName: "Last Name",
    cls: "Class",
    phone: "Phone Number",
    regBtn: "Register & Generate Credentials",
    login: "Login",
    pass: "Password",
    enter: "Sign In",
    dashboard: "Dashboard",
    students: "Students",
    teachers: "Teachers",
    journal: "Journal & Attendance",
    schedules: "Schedules",
    exams: "Exams & Tests",
    homework: "Homework",
    chat: "Live Chat",
    ai: "AI Assistant",
    rating: "Leaderboard",
    idCard: "Student ID",
    report: "Daily Report",
    library: "Library",
    announcements: "Announcements",
    logout: "Logout",
    excel: "Export Excel (.csv)"
  }
};

const CLASSES = [];
for (let i = 1; i <= 11; i++) {
  ["A", "B", "V", "G"].forEach(s => CLASSES.push(`${i}-${s}`));
}

const STORAGE_KEY = "MAKTAB34_CLEAN_DB_V1";
const bus = new BroadcastChannel("maktab34_live_bus");

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    lockdown: false,
    director: { login: "MAKTAB-34", pass: "MAKTAB-34_ffkc", name: "Direktor (34-MAKTAB)" },
    teachers: [
      { id: "T1", name: "Karimov Sardor", subject: "Matematika", classLead: "10-B", login: "ustoz_mat", pass: "3434", phone: "+998 90 111 22 33", blocked: false },
      { id: "T2", name: "Raximova Nilufar", subject: "Ingliz tili", classLead: "9-A", login: "ustoz_eng", pass: "3434", phone: "+998 91 222 33 44", blocked: false },
      { id: "T3", name: "Tursunov Bekzod", subject: "Informatika", classLead: "11-A", login: "ustoz_it", pass: "3434", phone: "+998 93 333 44 55", blocked: false }
    ],
    students: [],
    grades: [],
    attendance: [],
    schedules: [
      {
        id: "S-10B",
        className: "10-B",
        title: "10-B Sinf Dars Jadvali",
        text: "Dushanba: Algebra, Fizika, Ingliz tili, Tarix
Seshanba: Geometriya, Ona tili, Kimyo, Informatika
Chorshanba: Algebra, Adabiyot, Rus tili, Geografiya
Payshanba: Fizika, Ingliz tili, Biologiya, Huquq
Juma: Tarbiya, Kimyo, Geometriya, Jismoniy tarbiya",
        fileUrl: "",
        fileType: "",
        fileName: "",
        updated: new Date().toLocaleDateString()
      }
    ],
    exams: [
      {
        id: "E-1",
        className: "10-B",
        subject: "Matematika",
        teacher: "Karimov Sardor",
        title: "Kvadrat tenglamalar nazorat ishi",
        question: "x^2 - 5x + 6 = 0 tenglamaning ildizlari qaysi?",
        options: ["2 va 3", "-2 va -3", "1 va 6"],
        correct: 0
      }
    ],
    submissions: [],
    homeworks: [
      { id: "H-1", className: "10-B", subject: "Matematika", teacher: "Karimov Sardor", text: "120-125 misollar yechimi", due: "Ertaga" }
    ],
    messages: [
      { sender: "Direktor (34-MAKTAB)", role: "Direktor", text: "Assalomu alaykum! Bugungi davomat va baholarni o'z vaqtida kiriting.", time: "08:30" }
    ],
    announcements: [
      { title: "34-MAKTAB Fan Olimpiadasi", date: "2026-12-20", body: "Barcha sinflar uchun matematika va informatika fanlaridan saralash bosqichi o'tkaziladi." },
      { title: "Ota-onalar Yig'ilishi", date: "2026-12-24", body: "Chorak yakuni bo'yicha ota-onalar bilan uchrashuv." }
    ],
    library: [
      { title: "Algebra (10-sinf)", author: "Sh. Alimov", pages: 288 },
      { title: "Informatika va IT", author: "M. Aripov", pages: 240 },
      { title: "English Grammar in Use", author: "R. Murphy", pages: 380 }
    ],
    logs: [{ time: new Date().toLocaleTimeString(), who: "SYSTEM", msg: "34-MAKTAB tizimi ishga tushdi" }]
  };
}

let DB = loadDB();
let UI = {
  lang: localStorage.getItem("M34_LANG") || "uz",
  theme: localStorage.getItem("M34_THEME") || "light",
  session: JSON.parse(sessionStorage.getItem("M34_USER") || "null"),
  tab: "dashboard",
  roleTab: "student",
  studentMode: "register",
  selectedClass: "10-B",
  adminOpen: false,
  logoTaps: 0
};

function persist(who = null, msg = null) {
  if (who && msg) {
    DB.logs.unshift({ time: new Date().toLocaleTimeString(), who, msg });
    if (DB.logs.length > 100) DB.logs.pop();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
  bus.postMessage({ type: "SYNC", db: DB });
}

bus.onmessage = (ev) => {
  if (ev.data && ev.data.type === "SYNC") {
    DB = ev.data.db;
    draw();
  }
};

window.addEventListener("storage", (ev) => {
  if (ev.key === STORAGE_KEY && ev.newValue) {
    DB = JSON.parse(ev.newValue);
    draw();
  }
});

function tr(key) {
  return (LANGS[UI.lang] && LANGS[UI.lang][key]) || LANGS.uz[key] || key;
}

function notify(text, kind = "info") {
  const wrap = document.getElementById("toastContainer");
  if (!wrap) return;
  const div = document.createElement("div");
  div.className = "toast";
  if (kind === "err") div.style.borderLeftColor = "var(--rose)";
  if (kind === "ok") div.style.borderLeftColor = "var(--emerald)";
  div.textContent = text;
  wrap.appendChild(div);
  setTimeout(() => div.remove(), 3500);
}

function switchTheme() {
  UI.theme = UI.theme === "light" ? "dark" : "light";
  localStorage.setItem("M34_THEME", UI.theme);
  draw();
}

function changeLang(l) {
  UI.lang = l;
  localStorage.setItem("M34_LANG", l);
  draw();
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    UI.adminOpen = !UI.adminOpen;
    drawAdmin();
  }
});

function tapEmblem() {
  UI.logoTaps++;
  if (UI.logoTaps >= 5) {
    UI.logoTaps = 0;
    UI.adminOpen = true;
    drawAdmin();
  }
}

function tickClock() {
  const el = document.getElementById("clockBadge");
  if (el) el.textContent = new Date().toLocaleTimeString("uz-UZ");
}
setInterval(tickClock, 1000);

async function loadWeather() {
  try {
    const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=41.2995&longitude=69.2401&current_weather=true");
    const j = await r.json();
    const w = document.getElementById("weatherBadge");
    if (w && j.current_weather) {
      const t = Math.round(j.current_weather.temperature);
      w.textContent = `Toshkent ${t > 0 ? "+" : ""}${t}°C`;
    }
  } catch (_) {
    const w = document.getElementById("weatherBadge");
    if (w) w.textContent = "Toshkent +14°C";
  }
}

function registerStudent(e) {
  e.preventDefault();
  if (DB.lockdown) return notify("Tizim bloklangan!", "err");
  const fn = document.getElementById("sFirst").value.trim();
  const ln = document.getElementById("sLast").value.trim();
  const cls = document.getElementById("sClass").value;
  const ph = document.getElementById("sPhone").value.trim();
  if (!fn || !ln || !ph) return notify("Barcha maydonlarni to'ldiring", "err");

  const code = "34M-" + Math.floor(1000 + Math.random() * 9000);
  const pass = "P" + Math.floor(10000 + Math.random() * 90000);
  const student = {
    id: code,
    firstName: fn,
    lastName: ln,
    fullName: `${ln} ${fn}`,
    className: cls,
    phone: ph,
    login: code,
    pass,
    blocked: false,
    created: new Date().toLocaleString()
  };

  DB.students.push(student);
  persist(student.fullName, `Ro'yxatdan o'tdi (${cls}, ${code})`);
  UI.session = { role: "student", user: student };
  sessionStorage.setItem("M34_USER", JSON.stringify(UI.session));
  UI.tab = "dashboard";
  notify(`Login: ${code} | Parol: ${pass}`, "ok");
  draw();
}

function signIn(e) {
  e.preventDefault();
  const login = document.getElementById("inLogin").value.trim();
  const pass = document.getElementById("inPass").value.trim();

  if (UI.roleTab === "director") {
    if (login === DB.director.login && pass === DB.director.pass) {
      UI.session = { role: "director", user: DB.director };
      sessionStorage.setItem("M34_USER", JSON.stringify(UI.session));
      UI.tab = "dashboard";
      persist("Direktor", "Panelga kirdi");
      draw();
    } else {
      notify("Direktor login yoki paroli noto'g'ri", "err");
    }
    return;
  }

  if (DB.lockdown) return notify("Tizim bloklangan!", "err");

  if (UI.roleTab === "teacher") {
    const t = DB.teachers.find(x => x.login === login && x.pass === pass);
    if (!t) return notify("O'qituvchi ma'lumotlari xato", "err");
    if (t.blocked) return notify("Hisob bloklangan", "err");
    UI.session = { role: "teacher", user: t };
    sessionStorage.setItem("M34_USER", JSON.stringify(UI.session));
    UI.tab = "dashboard";
    persist(t.name, "Kabinetga kirdi");
    draw();
    return;
  }

  const s = DB.students.find(x => x.login === login && x.pass === pass);
  if (!s) return notify("O'quvchi login yoki paroli topilmadi", "err");
  if (s.blocked) return notify("Hisob bloklangan", "err");
  UI.session = { role: "student", user: s };
  sessionStorage.setItem("M34_USER", JSON.stringify(UI.session));
  UI.tab = "dashboard";
  persist(s.fullName, "Kabinetga kirdi");
  draw();
}

function signOut() {
  UI.session = null;
  sessionStorage.removeItem("M34_USER");
  draw();
}

function exportCSV(filterCls = "ALL") {
  const rowsData = filterCls === "ALL" ? DB.students : DB.students.filter(s => s.className === filterCls);
  if (!rowsData.length) return notify("Eksport qilish uchun o'quvchi topilmadi", "err");

  const today = new Date().toISOString().slice(0, 10);
  const lines = [["ID", "F.I.Sh", "Sinf", "Telefon", "Parol", "O'rtacha Baho", "Bugungi Davomat"]];
  rowsData.forEach(s => {
    const gs = DB.grades.filter(g => g.studentId === s.id);
    const avg = gs.length ? (gs.reduce((a, b) => a + Number(b.score), 0) / gs.length).toFixed(2) : "-";
    const att = DB.attendance.find(a => a.studentId === s.id && a.date === today);
    lines.push([s.id, s.fullName, s.className, s.phone, s.pass, avg, att ? att.status : "-"]);
  });

  const csv = "﻿" + lines.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("
");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `34-MAKTAB_${filterCls}_${today}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  notify("Excel (.csv) yuklandi", "ok");
}

function saveMarkAndAtt(sid) {
  const teacher = UI.session.user;
  const st = DB.students.find(x => x.id === sid);
  if (!st) return;
  const scoreVal = document.getElementById(`sc_${sid}`).value;
  const noteVal = document.getElementById(`nt_${sid}`).value.trim();
  const attVal = document.getElementById(`at_${sid}`).value;
  const today = new Date().toISOString().slice(0, 10);

  if (scoreVal) {
    DB.grades.push({
      studentId: st.id,
      studentName: st.fullName,
      className: st.className,
      subject: teacher.subject,
      teacher: teacher.name,
      score: Number(scoreVal),
      note: noteVal || "Darsdagi faollik",
      date: today
    });
  }

  const idx = DB.attendance.findIndex(a => a.studentId === st.id && a.date === today);
  const entry = { studentId: st.id, studentName: st.fullName, className: st.className, status: attVal, date: today };
  if (idx >= 0) DB.attendance[idx] = entry;
  else DB.attendance.push(entry);

  persist(teacher.name, `${st.fullName} (${st.className}): ${attVal}${scoreVal ? ", baho " + scoreVal : ""}`);
  notify("Saqlandi", "ok");
  draw();
}

function addTeacher(e) {
  e.preventDefault();
  const name = document.getElementById("tName").value.trim();
  const subject = document.getElementById("tSub").value.trim();
  const classLead = document.getElementById("tCls").value;
  const phone = document.getElementById("tPh").value.trim();
  const login = document.getElementById("tLog").value.trim();
  const pass = document.getElementById("tPs").value.trim();
  if (!name || !subject || !login || !pass) return notify("Maydonlarni to'ldiring", "err");

  DB.teachers.push({ id: "T" + Date.now().toString().slice(-4), name, subject, classLead, phone, login, pass, blocked: false });
  persist("Direktor", `Ustoz qo'shildi: ${name}`);
  notify("O'qituvchi qo'shildi", "ok");
  draw();
}

function saveSchedule(e) {
  e.preventDefault();
  const cls = document.getElementById("schCls").value;
  const title = document.getElementById("schTitle").value.trim() || `${cls} Dars Jadvali`;
  const text = document.getElementById("schText").value.trim();
  const fileEl = document.getElementById("schFile");

  const done = (fileUrl = "", fileType = "", fileName = "") => {
    DB.schedules = DB.schedules.filter(s => s.className !== cls);
    DB.schedules.unshift({ id: "S-" + Date.now(), className: cls, title, text, fileUrl, fileType, fileName, updated: new Date().toLocaleString() });
    persist("Direktor", `${cls} sinfi dars jadvali yangilandi`);
    notify(`${cls} jadvali joylandi`, "ok");
    draw();
  };

  if (fileEl && fileEl.files && fileEl.files[0]) {
    const f = fileEl.files[0];
    const reader = new FileReader();
    reader.onload = () => done(reader.result, f.type, f.name);
    reader.readAsDataURL(f);
  } else {
    if (!text) return notify("Jadval matni yoki fayl kiriting", "err");
    done();
  }
}

function createExam(e) {
  e.preventDefault();
  const teacher = UI.session.user;
  const cls = document.getElementById("exCls").value;
  const title = document.getElementById("exTitle").value.trim();
  const q = document.getElementById("exQ").value.trim();
  const a = document.getElementById("exA").value.trim();
  const b = document.getElementById("exB").value.trim();
  const c = document.getElementById("exC").value.trim() || "Javob C";
  const correct = Number(document.getElementById("exCorrect").value);
  if (!title || !q || !a || !b) return notify("Savolni to'liq kiriting", "err");

  DB.exams.unshift({
    id: "E-" + Date.now(),
    className: cls,
    subject: teacher.subject,
    teacher: teacher.name,
    title,
    question: q,
    options: [a, b, c],
    correct
  });
  persist(teacher.name, `${cls} ga nazorat ishi yuborildi`);
  notify("Nazorat ishi yuborildi", "ok");
  draw();
}

function answerExam(examId) {
  const st = UI.session.user;
  const ex = DB.exams.find(x => x.id === examId);
  if (!ex) return;
  const picked = document.querySelector(`input[name="q_${examId}"]:checked`);
  if (!picked) return notify("Javob variantini tanlang", "err");
  const isRight = Number(picked.value) === ex.correct;
  const mark = isRight ? 5 : 3;

  DB.submissions.push({ examId, studentId: st.id, studentName: st.fullName, mark });
  DB.grades.push({
    studentId: st.id,
    studentName: st.fullName,
    className: st.className,
    subject: ex.subject,
    teacher: ex.teacher,
    score: mark,
    note: `Nazorat ishi (${isRight ? "To'g'ri" : "Qisman"})`,
    date: new Date().toISOString().slice(0, 10)
  });
  persist(st.fullName, `Nazorat ishi topshirildi -> Baho: ${mark}`);
  notify(`Natija saqlandi! Baho: ${mark}`, "ok");
  draw();
}

function sendChat(e) {
  e.preventDefault();
  const inp = document.getElementById("chatText");
  const val = inp.value.trim();
  if (!val) return;
  const sender = UI.session.role === "director" ? DB.director.name : UI.session.user.name;
  const role = UI.session.role === "director" ? "Direktor" : UI.session.user.subject;
  DB.messages.push({ sender, role, text: val, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
  persist();
  inp.value = "";
  draw();
  setTimeout(() => {
    const box = document.getElementById("chatBox");
    if (box) box.scrollTop = box.scrollHeight;
  }, 40);
}

function runAI(e) {
  e.preventDefault();
  const inp = document.getElementById("aiInp");
  const q = inp.value.trim();
  if (!q) return;
  const t = UI.session.user;
  const days = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  const todayDay = days[new Date().getDay()];
  const sch = DB.schedules.find(s => s.className === t.classLead) || DB.schedules[0];

  let out = `<b>${t.name}</b> (${t.subject}) uchun AI javobi:<br><br>`;
  if (/dars|jadval|bugun|sinf/i.test(q)) {
    out += `Bugun <b>${todayDay}</b>. Sizning rahbarlik sinfingiz: <b>${t.classLead}</b>.<br>`;
    if (sch) out += `Jadval (${sch.className}):<br><pre style="white-space:pre-wrap; margin-top:6px;">${sch.text}</pre>`;
  } else {
    out += `Darsni samarali o'tish uchun: 1) 5 daqiqalik savol-javob; 2) Amaliy topshiriq; 3) Elektron jurnalga faollikni qayd etish.`;
  }
  const box = document.getElementById("aiOut");
  if (box) box.innerHTML = out;
  inp.value = "";
}

function drawAdmin() {
  const modal = document.getElementById("superAdminModal");
  if (!modal) return;
  if (!UI.adminOpen) {
    modal.style.display = "none";
    return;
  }
  modal.style.display = "flex";
  modal.innerHTML = `
    <div class="card" style="width:100%; max-width:920px; max-height:88vh; overflow-y:auto; padding:24px; border:2px solid var(--rose);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <div>
          <span class="pill pill-red">SUPER-ADMIN (CTRL + S)</span>
          <h2 style="margin-top:6px;">34-MAKTAB To'liq Boshqaruv</h2>
        </div>
        <button class="btn btn-ghost" onclick="UI.adminOpen=false; drawAdmin();">✕ Yopish</button>
      </div>
      <div class="grid-auto" style="margin-bottom:18px;">
        <div class="card" style="padding:14px;">
          <div style="font-size:0.8rem; color:var(--muted);">Tizim Holati</div>
          <div style="font-weight:700; margin:6px 0;">${DB.lockdown ? "BLOKLANGAN" : "FAOL"}</div>
          <button class="btn ${DB.lockdown ? "btn-emerald" : "btn-danger"}" onclick="DB.lockdown=!DB.lockdown; persist('ADMIN','Lockdown o\'zgardi'); drawAdmin();">${DB.lockdown ? "Ochish" : "Bloklash"}</button>
        </div>
        <div class="card" style="padding:14px;">
          <div style="font-size:0.8rem; color:var(--muted);">Backup JSON</div>
          <div style="font-weight:700; margin:6px 0;">${DB.students.length} o'quvchi</div>
          <button class="btn btn-primary" onclick="downloadJSON()">JSON Yuklash</button>
        </div>
      </div>
      <div class="table-box" style="margin-bottom:16px;">
        <table>
          <thead><tr><th>Rol</th><th>Ism</th><th>Login / Parol</th><th>Amal</th></tr></thead>
          <tbody>
            ${DB.teachers.map((t, i) => `
              <tr>
                <td><span class="pill pill-blue">Ustoz</span></td>
                <td>${t.name} (${t.subject})</td>
                <td class="mono">${t.login} / ${t.pass}</td>
                <td><button class="btn btn-danger" onclick="DB.teachers.splice(${i},1); persist('ADMIN','Ustoz o\'chirildi'); drawAdmin();">O'chirish</button></td>
              </tr>
            `).join("")}
            ${DB.students.map((s, i) => `
              <tr>
                <td><span class="pill pill-green">O'quvchi</span></td>
                <td>${s.fullName} (${s.className})</td>
                <td class="mono">${s.login} / ${s.pass}</td>
                <td><button class="btn btn-danger" onclick="DB.students.splice(${i},1); persist('ADMIN','O\'quvchi o\'chirildi'); drawAdmin();">O'chirish</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <div class="card" style="padding:12px; max-height:150px; overflow-y:auto; font-size:0.8rem;" class="mono">
        ${DB.logs.map(l => `<div>[${l.time}] <b>${l.who}:</b> ${l.msg}</div>`).join("")}
      </div>
    </div>
  `;
}

function downloadJSON() {
  const b = new Blob([JSON.stringify(DB, null, 2)], { type: "application/json" });
  const u = URL.createObjectURL(b);
  const a = document.createElement("a");
  a.href = u;
  a.download = "34-MAKTAB_backup.json";
  a.click();
  URL.revokeObjectURL(u);
}

function draw() {
  document.documentElement.setAttribute("data-theme", UI.theme);
  const root = document.getElementById("appRoot");
  if (!root) return;
  root.innerHTML = UI.session ? drawPanel() : drawAuth();
  tickClock();
  setTimeout(drawCharts, 60);
}

function drawAuth() {
  return `
    <div style="min-height:100vh; display:flex; flex-direction:column; justify-content:space-between; padding:22px;">
      <div style="max-width:1120px; width:100%; margin:0 auto; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div style="display:flex; align-items:center; gap:10px; cursor:pointer;" onclick="tapEmblem()">
          <div style="width:40px; height:40px; border-radius:12px; background:linear-gradient(135deg,var(--primary),var(--emerald)); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800;" class="display">34</div>
          <div>
            <div class="display" style="font-weight:800; font-size:1.2rem;">${tr("brand")}</div>
            <div style="font-size:0.76rem; color:var(--muted);">${tr("sub")}</div>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="pill pill-blue mono" id="weatherBadge">Toshkent +14°C</span>
          <span class="pill pill-green mono" id="clockBadge">--:--:--</span>
          <select class="field" style="width:auto; padding:6px 10px;" onchange="changeLang(this.value)">
            <option value="uz" ${UI.lang==="uz"?"selected":""}>UZ</option>
            <option value="ru" ${UI.lang==="ru"?"selected":""}>RU</option>
            <option value="en" ${UI.lang==="en"?"selected":""}>EN</option>
          </select>
          <button class="btn btn-ghost" onclick="switchTheme()">${UI.theme === "light" ? "🌙" : "☀️"}</button>
        </div>
      </div>

      <div class="grid-2" style="max-width:1040px; width:100%; margin:28px auto; align-items:center;">
        <div>
          <span class="pill pill-amber" style="margin-bottom:12px;">34-MAKTAB ONLAYN PLATFORMASI</span>
          <h1 style="font-size:2.4rem; line-height:1.15; margin-bottom:14px;">Butun Maktab Real Vaqtda Bitta Tizimda</h1>
          <p style="color:var(--text-2); line-height:1.6; margin-bottom:20px;">
            Direktor nazorati, elektron jurnal, davomat, sinflar kesimida dars jadvallari, nazorat ishlari, reyting va Excel eksport.
          </p>
          <div class="grid-auto">
            <div class="card" style="padding:14px; text-align:center;">
              <div class="display" style="font-size:1.5rem; font-weight:800; color:var(--primary);">${DB.students.length}</div>
              <div style="font-size:0.78rem; color:var(--muted);">${tr("students")}</div>
            </div>
            <div class="card" style="padding:14px; text-align:center;">
              <div class="display" style="font-size:1.5rem; font-weight:800; color:var(--emerald);">${DB.teachers.length}</div>
              <div style="font-size:0.78rem; color:var(--muted);">${tr("teachers")}</div>
            </div>
          </div>
        </div>

        <div class="card" style="padding:26px;">
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px; background:var(--input); padding:5px; border-radius:12px; margin-bottom:18px;">
            <button class="nav-btn ${UI.roleTab==="student"?"active":""}" style="justify-content:center; margin:0;" onclick="UI.roleTab='student'; draw();">${tr("student")}</button>
            <button class="nav-btn ${UI.roleTab==="teacher"?"active":""}" style="justify-content:center; margin:0;" onclick="UI.roleTab='teacher'; draw();">${tr("teacher")}</button>
            <button class="nav-btn ${UI.roleTab==="director"?"active":""}" style="justify-content:center; margin:0;" onclick="UI.roleTab='director'; draw();">${tr("director")}</button>
          </div>

          ${UI.roleTab === "student" ? `
            <div style="display:flex; gap:8px; margin-bottom:16px;">
              <button class="btn btn-ghost" style="flex:1; ${UI.studentMode==="register"?"border-color:var(--primary);":""}" onclick="UI.studentMode='register'; draw();">${tr("regTitle")}</button>
              <button class="btn btn-ghost" style="flex:1; ${UI.studentMode==="login"?"border-color:var(--primary);":""}" onclick="UI.studentMode='login'; draw();">${tr("loginTitle")}</button>
            </div>
          ` : ""}

          ${UI.roleTab === "student" && UI.studentMode === "register" ? `
            <form onsubmit="registerStudent(event)" style="display:flex; flex-direction:column; gap:12px;">
              <input id="sFirst" class="field" placeholder="${tr("firstName")}" required />
              <input id="sLast" class="field" placeholder="${tr("lastName")}" required />
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                <select id="sClass" class="field">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
                <input id="sPhone" class="field" placeholder="${tr("phone")}" required />
              </div>
              <button type="submit" class="btn btn-primary">${tr("regBtn")}</button>
            </form>
          ` : `
            <form onsubmit="signIn(event)" style="display:flex; flex-direction:column; gap:12px;">
              <input id="inLogin" class="field mono" placeholder="${tr("login")}" required />
              <input id="inPass" type="password" class="field mono" placeholder="${tr("pass")}" required />
              <button type="submit" class="btn btn-primary">${tr("enter")}</button>
            </form>
          `}
        </div>
      </div>

      <div style="text-align:center; font-size:0.8rem; color:var(--muted);">34-MAKTAB • 2026</div>
    </div>
  `;
}

function menuForRole() {
  const r = UI.session.role;
  if (r === "director") {
    return [
      ["dashboard", "📊", tr("dashboard")],
      ["students", "🎓", tr("students")],
      ["teachers", "👨‍🏫", tr("teachers")],
      ["schedules", "📅", tr("schedules")],
      ["report", "📑", tr("report")],
      ["chat", "💬", tr("chat")],
      ["announcements", "📢", tr("announcements")]
    ];
  }
  if (r === "teacher") {
    return [
      ["dashboard", "📊", tr("dashboard")],
      ["journal", "✍️", tr("journal")],
      ["exams", "📝", tr("exams")],
      ["schedules", "📅", tr("schedules")],
      ["chat", "💬", tr("chat")],
      ["ai", "🤖", tr("ai")]
    ];
  }
  return [
    ["dashboard", "🏠", tr("dashboard")],
    ["idCard", "🪪", tr("idCard")],
    ["rating", "🏆", tr("rating")],
    ["schedules", "📅", tr("schedules")],
    ["exams", "📝", tr("exams")],
    ["library", "📖", tr("library")]
  ];
}

function drawPanel() {
  const menu = menuForRole();
  const name = UI.session.role === "director" ? DB.director.name : (UI.session.user.fullName || UI.session.user.name);
  return `
    <div class="shell">
      <aside class="sidebar" id="sideNav">
        <div style="display:flex; align-items:center; gap:10px; padding-bottom:16px; border-bottom:1px solid var(--line); cursor:pointer;" onclick="tapEmblem()">
          <div style="width:38px; height:38px; border-radius:11px; background:linear-gradient(135deg,var(--primary),var(--emerald)); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800;" class="display">34</div>
          <div>
            <div class="display" style="font-weight:800;">${tr("brand")}</div>
            <div style="font-size:0.72rem; color:var(--muted);">Smart Campus OS</div>
          </div>
        </div>
        <div style="padding:12px 2px; flex:1; overflow-y:auto;">
          ${menu.map(([id, ic, lbl]) => `
            <button class="nav-btn ${UI.tab===id?"active":""}" onclick="UI.tab='${id}'; document.getElementById('sideNav').classList.remove('open'); draw();">
              <span>${ic}</span><span>${lbl}</span>
            </button>
          `).join("")}
        </div>
        <div style="padding-top:12px; border-top:1px solid var(--line);">
          <div style="font-size:0.86rem; font-weight:700; margin-bottom:8px;">${name}</div>
          <button class="btn btn-danger" style="width:100%;" onclick="signOut()">${tr("logout")}</button>
        </div>
      </aside>
      <div class="content-wrap">
        <header class="topbar">
          <div style="display:flex; align-items:center; gap:10px;">
            <button class="btn btn-ghost burger" onclick="document.getElementById('sideNav').classList.toggle('open')">☰</button>
            <h2 style="font-size:1.15rem;">${menu.find(x => x[0] === UI.tab)?.[2] || tr("dashboard")}</h2>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="pill pill-blue mono" id="weatherBadge">Toshkent +14°C</span>
            <span class="pill pill-green mono" id="clockBadge">--:--:--</span>
            <select class="field" style="width:auto; padding:6px 10px;" onchange="changeLang(this.value)">
              <option value="uz" ${UI.lang==="uz"?"selected":""}>UZ</option>
              <option value="ru" ${UI.lang==="ru"?"selected":""}>RU</option>
              <option value="en" ${UI.lang==="en"?"selected":""}>EN</option>
            </select>
            <button class="btn btn-ghost" onclick="switchTheme()">${UI.theme === "light" ? "🌙" : "☀️"}</button>
          </div>
        </header>
        <main style="padding:22px; max-width:1280px; width:100%; margin:0 auto;">
          ${drawBody()}
        </main>
      </div>
    </div>
  `;
}

function drawBody() {
  const role = UI.session.role;
  const tab = UI.tab;
  const today = new Date().toISOString().slice(0, 10);

  if (tab === "chat") {
    return `
      <div class="card" style="padding:22px;">
        <h3 style="margin-bottom:12px;">💬 ${tr("chat")}</h3>
        <div class="chat-stream" id="chatBox">
          ${DB.messages.map(m => {
            const mine = m.sender === (role === "director" ? DB.director.name : UI.session.user.name);
            return `<div class="bubble ${mine ? "out" : "in"}"><div style="font-size:0.72rem; opacity:0.8; font-weight:700; margin-bottom:3px;">${m.sender} • ${m.time}</div>${m.text}</div>`;
          }).join("")}
        </div>
        <form onsubmit="sendChat(event)" style="display:flex; gap:10px;">
          <input id="chatText" class="field" placeholder="Xabar yozing..." required />
          <button type="submit" class="btn btn-primary">Yuborish</button>
        </form>
      </div>
    `;
  }

  if (tab === "schedules") {
    return `
      <div style="display:flex; flex-direction:column; gap:18px;">
        ${role === "director" ? `
          <div class="card" style="padding:22px;">
            <h3 style="margin-bottom:12px;">📅 Dars Jadvali Joylash</h3>
            <form onsubmit="saveSchedule(event)" class="grid-auto">
              <select id="schCls" class="field">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
              <input id="schTitle" class="field" placeholder="Sarlavha" />
              <input id="schFile" type="file" accept="image/*,application/pdf" class="field" />
              <textarea id="schText" rows="3" class="field" style="grid-column:1/-1;" placeholder="Dars jadvali matni..."></textarea>
              <button type="submit" class="btn btn-primary" style="grid-column:1/-1;">Sinfga Yuborish</button>
            </form>
          </div>
        ` : ""}
        <div class="grid-2">
          ${DB.schedules.map(s => `
            <div class="card" style="padding:20px;">
              <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <span class="pill pill-blue">${s.className}</span>
                <span style="font-size:0.76rem; color:var(--muted);">${s.updated}</span>
              </div>
              <h4 style="margin-bottom:8px;">${s.title}</h4>
              <pre style="white-space:pre-wrap; font-family:inherit; font-size:0.9rem; color:var(--text-2);">${s.text || ""}</pre>
              ${s.fileUrl ? (s.fileType.startsWith("image/") ? `<img src="${s.fileUrl}" style="max-width:100%; border-radius:10px; margin-top:10px;" />` : `<a href="${s.fileUrl}" download="${s.fileName || "jadval.pdf"}" class="btn btn-emerald" style="margin-top:10px;">📄 ${s.fileName || "PDF Yuklash"}</a>`) : ""}
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (role === "director") {
    if (tab === "dashboard") {
      const present = DB.attendance.filter(a => a.date === today && a.status === "Keldi").length;
      const avg = DB.grades.length ? (DB.grades.reduce((a, b) => a + Number(b.score), 0) / DB.grades.length).toFixed(2) : "0.0";
      return `
        <div class="grid-auto" style="margin-bottom:20px;">
          <div class="card" style="padding:18px;"><div style="color:var(--muted); font-size:0.8rem;">${tr("students")}</div><div class="display" style="font-size:1.9rem; font-weight:800; color:var(--primary);">${DB.students.length}</div></div>
          <div class="card" style="padding:18px;"><div style="color:var(--muted); font-size:0.8rem;">${tr("teachers")}</div><div class="display" style="font-size:1.9rem; font-weight:800; color:var(--emerald);">${DB.teachers.length}</div></div>
          <div class="card" style="padding:18px;"><div style="color:var(--muted); font-size:0.8rem;">Bugun Keldi</div><div class="display" style="font-size:1.9rem; font-weight:800; color:var(--amber);">${present}</div></div>
          <div class="card" style="padding:18px;"><div style="color:var(--muted); font-size:0.8rem;">O'rtacha Baho</div><div class="display" style="font-size:1.9rem; font-weight:800;">${avg}</div></div>
        </div>
        <div class="grid-2" style="margin-bottom:20px;">
          <div class="card" style="padding:18px;"><h4 style="margin-bottom:10px;">Davomat Diagrammasi</h4><canvas id="ch1" height="170"></canvas></div>
          <div class="card" style="padding:18px;"><h4 style="margin-bottom:10px;">Baholar Taqsimoti</h4><canvas id="ch2" height="170"></canvas></div>
        </div>
        <div class="card" style="padding:18px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <select id="expSel" class="field" style="width:auto;">
            <option value="ALL">Butun Maktab</option>
            ${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}
          </select>
          <button class="btn btn-emerald" onclick="exportCSV(document.getElementById('expSel').value)">📥 ${tr("excel")}</button>
        </div>
      `;
    }
    if (tab === "students") {
      return `
        <div class="card" style="padding:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <h3>🎓 ${tr("students")} (${DB.students.length})</h3>
            <button class="btn btn-emerald" onclick="exportCSV('ALL')">📥 ${tr("excel")}</button>
          </div>
          <div class="table-box">
            <table>
              <thead><tr><th>ID</th><th>F.I.Sh</th><th>Sinf</th><th>Telefon</th><th>Parol</th><th>Davomat</th></tr></thead>
              <tbody>
                ${DB.students.length ? DB.students.map(s => {
                  const att = DB.attendance.find(a => a.studentId === s.id && a.date === today);
                  return `<tr><td class="mono">${s.id}</td><td><b>${s.fullName}</b></td><td><span class="pill pill-blue">${s.className}</span></td><td>${s.phone}</td><td class="mono">${s.pass}</td><td>${att ? `<span class="pill pill-green">${att.status}</span>` : "-"}</td></tr>`;
                }).join("") : `<tr><td colspan="6" style="text-align:center; color:var(--muted);">O'quvchilar hali ro'yxatdan o'tmagan</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (tab === "teachers") {
      return `
        <div class="card" style="padding:20px; margin-bottom:18px;">
          <h3 style="margin-bottom:12px;">➕ Yangi O'qituvchi Qo'shish</h3>
          <form onsubmit="addTeacher(event)" class="grid-auto">
            <input id="tName" class="field" placeholder="F.I.Sh" required />
            <input id="tSub" class="field" placeholder="Fani" required />
            <select id="tCls" class="field">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
            <input id="tPh" class="field" placeholder="Telefon" />
            <input id="tLog" class="field mono" placeholder="Login" required />
            <input id="tPs" class="field mono" placeholder="Parol" required />
            <button type="submit" class="btn btn-primary">Saqlash</button>
          </form>
        </div>
        <div class="card" style="padding:20px;">
          <div class="table-box">
            <table>
              <thead><tr><th>Ism</th><th>Fan</th><th>Sinf</th><th>Login / Parol</th></tr></thead>
              <tbody>${DB.teachers.map(t => `<tr><td><b>${t.name}</b></td><td>${t.subject}</td><td>${t.classLead}</td><td class="mono">${t.login} / ${t.pass}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (tab === "report") {
      const k = DB.attendance.filter(a => a.date === today && a.status === "Keldi").length;
      const km = DB.attendance.filter(a => a.date === today && a.status === "Kelmadi").length;
      return `
        <div class="card" style="padding:22px;">
          <h3 style="margin-bottom:12px;">📑 ${tr("report")} (${today})</h3>
          <div class="grid-auto">
            <div class="card" style="padding:16px;">Keldi: <b style="color:var(--emerald); font-size:1.4rem;">${k}</b></div>
            <div class="card" style="padding:16px;">Kelmadi: <b style="color:var(--rose); font-size:1.4rem;">${km}</b></div>
            <div class="card" style="padding:16px;">Bugungi Baholar: <b style="color:var(--primary); font-size:1.4rem;">${DB.grades.filter(g => g.date === today).length}</b></div>
          </div>
        </div>
      `;
    }
    if (tab === "announcements") {
      return `<div class="grid-2">${DB.announcements.map(a => `<div class="card" style="padding:20px;"><span class="pill pill-amber">${a.date}</span><h4 style="margin:8px 0;">${a.title}</h4><p style="color:var(--text-2);">${a.body}</p></div>`).join("")}</div>`;
    }
  }

  if (role === "teacher") {
    const t = UI.session.user;
    const list = DB.students.filter(s => s.className === UI.selectedClass);
    if (tab === "dashboard") {
      return `<div class="card" style="padding:22px;"><h3>Salom, ${t.name}!</h3><p style="color:var(--text-2); margin-top:8px;">Fan: <b>${t.subject}</b> | Rahbarlik sinfi: <b>${t.classLead}</b></p></div>`;
    }
    if (tab === "journal") {
      return `
        <div class="card" style="padding:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <h3>✍️ ${tr("journal")} (${t.subject})</h3>
            <select class="field" style="width:auto;" onchange="UI.selectedClass=this.value; draw();">
              ${CLASSES.map(c => `<option value="${c}" ${UI.selectedClass===c?"selected":""}>${c}</option>`).join("")}
            </select>
          </div>
          <div class="table-box">
            <table>
              <thead><tr><th>O'quvchi</th><th>Davomat</th><th>Baho</th><th>Izoh</th><th>Saqlash</th></tr></thead>
              <tbody>
                ${list.length ? list.map(s => `
                  <tr>
                    <td><b>${s.fullName}</b></td>
                    <td><select id="at_${s.id}" class="field" style="padding:6px;"><option value="Keldi">Keldi</option><option value="Kelmadi">Kelmadi</option></select></td>
                    <td><select id="sc_${s.id}" class="field" style="padding:6px;"><option value="">-</option><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option></select></td>
                    <td><input id="nt_${s.id}" class="field" style="padding:6px;" placeholder="Izoh" /></td>
                    <td><button class="btn btn-primary" onclick="saveMarkAndAtt('${s.id}')">Saqlash</button></td>
                  </tr>
                `).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Bu sinfda o'quvchi yo'q</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (tab === "exams") {
      return `
        <div class="card" style="padding:20px;">
          <h3 style="margin-bottom:12px;">📝 Sinfga Nazorat Ishi Yuborish</h3>
          <form onsubmit="createExam(event)" class="grid-auto">
            <select id="exCls" class="field">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
            <input id="exTitle" class="field" placeholder="Mavzu" required />
            <input id="exQ" class="field" style="grid-column:1/-1;" placeholder="Savol matni" required />
            <input id="exA" class="field" placeholder="Variant A" required />
            <input id="exB" class="field" placeholder="Variant B" required />
            <input id="exC" class="field" placeholder="Variant C" />
            <select id="exCorrect" class="field"><option value="0">To'g'ri: A</option><option value="1">To'g'ri: B</option><option value="2">To'g'ri: C</option></select>
            <button type="submit" class="btn btn-primary" style="grid-column:1/-1;">Yuborish</button>
          </form>
        </div>
      `;
    }
    if (tab === "ai") {
      return `
        <div class="card" style="padding:22px;">
          <h3 style="margin-bottom:10px;">🤖 ${tr("ai")}</h3>
          <div id="aiOut" class="card" style="padding:14px; background:var(--input); margin-bottom:12px; min-height:80px;">Bugun qaysi sinfda darsingiz borligini so'rang.</div>
          <form onsubmit="runAI(event)" style="display:flex; gap:10px;">
            <input id="aiInp" class="field" placeholder="Masalan: Bugun qaysi sinfda darsim bor?" required />
            <button type="submit" class="btn btn-primary">So'rash</button>
          </form>
        </div>
      `;
    }
  }

  if (role === "student") {
    const s = UI.session.user;
    const gs = DB.grades.filter(g => g.studentId === s.id);
    const avg = gs.length ? (gs.reduce((a, b) => a + Number(b.score), 0) / gs.length).toFixed(2) : "-";
    if (tab === "dashboard") {
      return `
        <div class="grid-auto" style="margin-bottom:18px;">
          <div class="card" style="padding:18px;"><div style="font-size:0.8rem; color:var(--muted);">ID / Login</div><div class="mono" style="font-size:1.4rem; font-weight:800; color:var(--primary);">${s.id}</div></div>
          <div class="card" style="padding:18px;"><div style="font-size:0.8rem; color:var(--muted);">Sinf</div><div class="display" style="font-size:1.6rem; font-weight:800;">${s.className}</div></div>
          <div class="card" style="padding:18px;"><div style="font-size:0.8rem; color:var(--muted);">O'rtacha Baho</div><div class="display" style="font-size:1.6rem; font-weight:800; color:var(--emerald);">${avg}</div></div>
        </div>
        <div class="card" style="padding:20px;">
          <h4 style="margin-bottom:10px;">Baholarim</h4>
          <div class="table-box">
            <table>
              <thead><tr><th>Fan</th><th>Baho</th><th>Izoh</th><th>Sana</th></tr></thead>
              <tbody>${gs.length ? gs.map(g => `<tr><td>${g.subject}</td><td><span class="pill pill-green">${g.score}</span></td><td>${g.note}</td><td class="mono">${g.date}</td></tr>`).join("") : `<tr><td colspan="4" style="text-align:center; color:var(--muted);">Hali baho yo'q</td></tr>`}</tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (tab === "idCard") {
      return `
        <div style="max-width:440px; margin:0 auto;">
          <div class="id-card">
            <div style="font-size:0.75rem; opacity:0.8;">34-MAKTAB RAQAMLI ID</div>
            <h3 style="margin:8px 0 16px;">${s.fullName}</h3>
            <div style="display:flex; justify-content:space-between;" class="mono">
              <div>Login: <b>${s.login}</b></div>
              <div>Parol: <b>${s.pass}</b></div>
            </div>
            <div style="margin-top:12px; font-size:0.82rem; opacity:0.85;">Sinf: ${s.className} • ${s.phone}</div>
          </div>
        </div>
      `;
    }
    if (tab === "rating") {
      const rank = DB.students.map(st => {
        const arr = DB.grades.filter(g => g.studentId === st.id);
        const a = arr.length ? arr.reduce((x, y) => x + Number(y.score), 0) / arr.length : 0;
        return { ...st, a };
      }).sort((x, y) => y.a - x.a);
      return `
        <div class="card" style="padding:20px;">
          <h3 style="margin-bottom:12px;">🏆 ${tr("rating")}</h3>
          <div class="table-box">
            <table>
              <thead><tr><th>#</th><th>O'quvchi</th><th>Sinf</th><th>Ball</th></tr></thead>
              <tbody>${rank.map((r, i) => `<tr><td>${i + 1}</td><td><b>${r.fullName}</b></td><td>${r.className}</td><td><span class="pill pill-green">${r.a.toFixed(2)}</span></td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (tab === "exams") {
      const mine = DB.exams.filter(e => e.className === s.className);
      return `
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${mine.length ? mine.map(ex => {
            const done = DB.submissions.find(sub => sub.examId === ex.id && sub.studentId === s.id);
            return `
              <div class="card" style="padding:20px;">
                <span class="pill pill-amber">${ex.subject}</span>
                <h4 style="margin:8px 0;">${ex.title}</h4>
                ${done ? `<span class="pill pill-green">Topshirilgan • Baho: ${done.mark}</span>` : `
                  <p style="margin-bottom:10px;">${ex.question}</p>
                  ${ex.options.map((op, idx) => `<label style="display:block; margin-bottom:6px;"><input type="radio" name="q_${ex.id}" value="${idx}" /> ${op}</label>`).join("")}
                  <button class="btn btn-primary" style="margin-top:8px;" onclick="answerExam('${ex.id}')">Javobni Yuborish</button>
                `}
              </div>
            `;
          }).join("") : `<div class="card" style="padding:20px; color:var(--muted);">Nazorat ishi yo'q</div>`}
        </div>
      `;
    }
    if (tab === "library") {
      return `<div class="grid-auto">${DB.library.map(b => `<div class="card" style="padding:18px;"><h4>${b.title}</h4><div style="font-size:0.82rem; color:var(--muted); margin:6px 0;">${b.author} • ${b.pages} bet</div><button class="btn btn-ghost" onclick="notify('${b.title} ochildi','ok')">O'qish</button></div>`).join("")}</div>`;
    }
  }
  return "";
}

function drawCharts() {
  if (typeof Chart === "undefined") return;
  const c1 = document.getElementById("ch1");
  const c2 = document.getElementById("ch2");
  if (c1) {
    new Chart(c1, {
      type: "bar",
      data: {
        labels: ["9-A", "9-B", "10-A", "10-B", "11-A"],
        datasets: [{ label: "Davomat %", data: [95, 93, 97, 99, 96], backgroundColor: "#2563eb", borderRadius: 6 }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }
  if (c2) {
    const n5 = DB.grades.filter(g => g.score === 5).length || 5;
    const n4 = DB.grades.filter(g => g.score === 4).length || 3;
    const n3 = DB.grades.filter(g => g.score === 3).length || 1;
    new Chart(c2, {
      type: "doughnut",
      data: {
        labels: ["5", "4", "3"],
        datasets: [{ data: [n5, n4, n3], backgroundColor: ["#059669", "#2563eb", "#d97706"] }]
      },
      options: { responsive: true }
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadWeather();
  draw();
});
