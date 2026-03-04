import React from "react";

function CertificatePage() {

const bookingId = localStorage.getItem("attendance");

return (

<div style={{ textAlign: "center", marginTop: "40px" }}>

<h1 style={{ color: "#1a237e" }}>Conference Certificate</h1>

<div
style={{
border: "8px solid #1a237e",
padding: "50px",
width: "700px",
margin: "auto",
marginTop: "30px",
background: "#fdfdfd",
boxShadow: "0 0 20px rgba(0,0,0,0.2)"
}}
>

<h2 style={{ fontSize: "32px", color: "#0d47a1" }}>
Certificate of Participation
</h2>

<p style={{ fontSize: "18px", marginTop: "20px" }}>
This certificate is proudly presented to
</p>

<h1 style={{ color: "#2e7d32", marginTop: "10px" }}>
{bookingId}
</h1>

<p style={{ fontSize: "18px", marginTop: "20px" }}>
For successfully attending the
</p>

<h2 style={{ color: "#d84315" }}>
International Conference Event
</h2>

<p style={{ marginTop: "20px", fontSize: "16px" }}>
Date: {new Date().toLocaleDateString()}
</p>

<br />

<div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px" }}>

<div>
<hr style={{ width: "200px" }} />
<p>Event Coordinator</p>
</div>

<div>
<hr style={{ width: "200px" }} />
<p>Organizer</p>
</div>

</div>

</div>

<br />

<button
style={{
padding: "12px 25px",
background: "#0d47a1",
color: "white",
border: "none",
borderRadius: "6px",
fontSize: "16px",
cursor: "pointer"
}}
onClick={() => window.print()}
>

Download Certificate

</button>

</div>

);

}

export default CertificatePage;