let teachers = [];
let subjectTeacher = {};
let allSubjects = [];
function addTeacher() {
  const name = document.getElementById("teacherName").value.trim();
  const subjectsInput = document.getElementById("subjects").value;

  if (!name || !subjectsInput) {
    alert("Fill all fields!");
    return;
  }

  const subjects = subjectsInput.split(",").map(s => s.trim());

  teachers.push({ name, subjects });

  subjects.forEach(sub => {
    subjectTeacher[sub] = name;
    allSubjects.push(sub);
  });

  renderTeachers();

  document.getElementById("teacherName").value = "";
  document.getElementById("subjects").value = "";
}
function renderTeachers() {
  const list = document.getElementById("teacherList");
  list.innerHTML = "";

  teachers.forEach((t, index) => {
    let div = document.createElement("div");
    div.className = "teacher-item";

    div.innerHTML = `
      <span>${t.name} → ${t.subjects.join(", ")}</span>
      <button class="delete-btn" onclick="deleteTeacher(${index})">Delete</button>
    `;

    list.appendChild(div);
  });
}
function deleteTeacher(index) {
  teachers.splice(index, 1);
  subjectTeacher = {};
  allSubjects = [];

  teachers.forEach(t => {
    t.subjects.forEach(sub => {
      subjectTeacher[sub] = t.name;
      allSubjects.push(sub);
    });
  });

  renderTeachers();
}
function generateTimetable() {
  const DAYS = parseInt(document.getElementById("days").value);
  const PERIODS = parseInt(document.getElementById("periods").value);

  if (!DAYS || !PERIODS || teachers.length === 0) {
    alert("Enter all data properly!");
    return;
  }

  let table = "<table><tr><th>Day/Period</th>";

  for (let p = 1; p <= PERIODS; p++) {
    table += `<th>P${p}</th>`;
  }

  table += "</tr>";

  for (let d = 0; d < DAYS; d++) {
    let usedTeachers = new Set();
    let shuffled = [...allSubjects].sort(() => Math.random() - 0.5);

    table += `<tr><th>Day ${d + 1}</th>`;

    for (let p = 0; p < PERIODS; p++) {
      let assigned = false;

      for (let sub of shuffled) {
        let teacher = subjectTeacher[sub];

        if (!usedTeachers.has(teacher)) {
          table += `<td>${sub}<br><small>${teacher}</small></td>`;
          usedTeachers.add(teacher);
          assigned = true;
          break;
        }
      }

      if (!assigned) {
        let sub = allSubjects[Math.floor(Math.random() * allSubjects.length)];
        table += `<td>${sub}<br><small>${subjectTeacher[sub]}</small></td>`;
      }
    }

    table += "</tr>";
  }

  table += "</table>";

  document.getElementById("timetable").innerHTML = table;
}