function login() {
    fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.teacherId) {
          localStorage.setItem("teacherId", data.teacherId);
          window.location.href = "/scan.html";
        } else {
          msg.innerText = data.msg;
        }
      });
  }
  