import React, { useState } from "react";

function Attendance() {

const [data] = useState(() => {
return localStorage.getItem("attendance");
});

return (

<div style={{ textAlign: "center", marginTop: "50px" }}>

<h2>Attendance Details</h2>

<h3>Booking ID : {data}</h3>

<p style={{color:"green",fontWeight:"bold"}}>
Attendance Marked Successfully ✅
</p>

<button
style={{
padding:"10px 20px",
background:"blue",
color:"white",
border:"none",
borderRadius:"5px"
}}
onClick={()=>window.location="/certificate"}
>
Download Certificate
</button>

</div>

);

}

export default Attendance;