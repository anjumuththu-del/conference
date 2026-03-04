import { useNavigate } from "react-router-dom";
import "../assets/dashboard.css";

function Dashboard(){

const navigate = useNavigate();
const username = localStorage.getItem("username");

const logout = ()=>{
localStorage.clear();
navigate("/");
}

return(

<div className="dashboard-container">

{/* Sidebar */}

<div className="sidebar">

<h2>Dashboard</h2>

<p>Welcome {username}</p>

<p onClick={()=>navigate("/events")}>Events</p>

<p onClick={()=>navigate("/register-event")}>Register Event</p>

<p onClick={()=>navigate("/qr-scanner")}>QR Scanner</p>

<p onClick={()=>navigate("/attendance")}>Attendance</p>

<p onClick={()=>navigate("/certificate")}>Certificate</p>

<p onClick={logout} style={{color:"red"}}>Logout</p>

</div>

{/* Main content */}

<div className="main">

<h1>Conference Attendance System</h1>

<div className="card-container">

<div className="card" onClick={()=>navigate("/events")}>
<h3>📅 Events</h3>
<p>View available events</p>
</div>

<div className="card" onClick={()=>navigate("/register-event")}>
<h3>📝 Register Event</h3>
<p>Register for events</p>
</div>

<div className="card" onClick={()=>navigate("/qr-scanner")}>
<h3>📷 QR Scan</h3>
<p>Scan event QR</p>
</div>

<div className="card" onClick={()=>navigate("/attendance")}>
<h3>📊 Attendance</h3>
<p>Check attendance</p>
</div>

<div className="card" onClick={()=>navigate("/certificate")}>
<h3>🏆 Certificate</h3>
<p>Download certificate</p>
</div>

</div>

</div>

</div>

)

}

export default Dashboard;