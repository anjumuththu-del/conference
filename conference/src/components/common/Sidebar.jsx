import { Link } from "react-router-dom";

function Sidebar(){

return(

<div style={{width:"200px",background:"#f4f4f4",height:"100vh",padding:"20px"}}>

<h3>Menu</h3>

<ul>

<li><Link to="/dashboard">Dashboard</Link></li>
<li><Link to="/events">Events</Link></li>
<li><Link to="/attendance">Attendance</Link></li>
<li><Link to="/qr">QR Code</Link></li>
<li><Link to="/certificate">Certificate</Link></li>

</ul>

</div>

)

}

export default Sidebar