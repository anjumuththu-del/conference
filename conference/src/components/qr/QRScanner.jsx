import { Scanner } from "@yudiel/react-qr-scanner";

function QRScanner() {

const handleScan = (result) => {

if (!result) return;

console.log(result);

let entry = localStorage.getItem("entryTime");

if (!entry) {

const entryTime = new Date().toLocaleTimeString();
localStorage.setItem("entryTime", entryTime);

alert("Entry Time Recorded");

} else {

const exitTime = new Date().toLocaleTimeString();
localStorage.setItem("exitTime", exitTime);

alert("Exit Time Recorded");

}

};

return (

<div style={{ textAlign: "center", marginTop: "40px" }}>

<h2>Scan QR Code</h2>

<Scanner
onScan={handleScan}
onError={(err) => console.log(err)}
/>

</div>

);

}

export default QRScanner;