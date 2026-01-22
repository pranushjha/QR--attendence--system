const tbody = document.querySelector("#teachersTable tbody");
const form = document.getElementById("addTeacherForm");

// 🔁 Load teachers
function loadTeachers() {
  fetch("/teachers/list")
    .then(res => res.json())
    .then(data => {
      tbody.innerHTML = "";

      data.forEach(t => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${t.id}</td>
          <td>${t.name}</td>
          <td>${t.email}</td>
          <td>
            <button onclick="deleteTeacher(${t.id})">Delete</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    });
}

// ➕ Add teacher
form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("/teachers/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.msg);
      form.reset();
      loadTeachers();
    });
});

// ❌ Delete teacher
function deleteTeacher(id) {
  if (!confirm("Delete this teacher?")) return;

  fetch(`/teachers/delete/${id}`, { method: "DELETE" })
    .then(res => res.json())
    .then(() => loadTeachers());
}

// Initial load
loadTeachers();
