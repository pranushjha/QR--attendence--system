fetch("/qr/generate")
  .then(res => res.json())
  .then(data => {
    QRCode.toCanvas(
      document.getElementById("qr"),
      data.qrData
    );
  })
  .catch(err => console.error(err));
