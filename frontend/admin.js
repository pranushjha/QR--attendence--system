fetch("/attendance/list")
  .then(res => res.json())
  .then(data => {
    const tbody = document.querySelector("#attendanceTable tbody");

    data.forEach(row => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${row.teacher_name}</td>
        <td>${row.date}</td>
        <td>${row.time}</td>
        <td>${row.status}</td>
      `;

      tbody.appendChild(tr);
    });
  });
