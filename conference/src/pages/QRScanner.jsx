import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

function QRScanner() {

useEffect(() => {

const scanner = new Html5QrcodeScanner(
"reader",
{ qrbox: { width: 250, height: 250 }, fps: 5 },
false
);

scanner.render(success, error);

function success(result) {
alert("Attendance Marked for " + result);
localStorage.setItem("attendance", result);
window.location.href = "/attendance";
}

function error() {
// ignore scan errors
}

}, []);

return (
<div style={{ textAlign: "center", marginTop: "50px" }}>
<h2>QR Code Scanner</h2>
<div id="reader" style={{ width: "300px", margin: "auto" }}></div>
</div>
);

}

export default QRScanner;