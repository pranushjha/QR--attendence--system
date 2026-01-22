const teacherId = localStorage.getItem("teacherId");

if (!teacherId) {
  window.location.href = "/login.html";
}

const qrScanner = new Html5Qrcode("preview");

Html5Qrcode.getCameras().then(devices => {
  if (devices && devices.length) {
    qrScanner.start(
      devices[0].id,
      { fps: 10, qrbox: 250 },
      qrHash => {
        qrScanner.stop();

        fetch("/attendance/mark", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ qrHash, teacherId })
        })
          .then(res => res.json())
          .then(data => {
            document.getElementById("msg").innerText = data.msg;
          });
      }
    );
  }
});
