import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

function QRCodePage(){

const location = useLocation();
const navigate = useNavigate();

const bookingId = location.state?.bookingId || "EVT12345";

return(

<div style={{textAlign:"center",marginTop:"60px"}}>

<h2>Event Ticket</h2>

<p>Booking ID</p>

<h3>{bookingId}</h3>

<div style={{marginTop:"20px"}}>
<QRCodeCanvas value={bookingId} size={200}/>
</div>

<p style={{marginTop:"20px"}}>
Show this QR code at event entry
</p>

<br/>

<button 
onClick={()=>navigate("/qr-scanner")}
style={{
padding:"10px 20px",
background:"#2563eb",
color:"white",
border:"none",
borderRadius:"6px",
cursor:"pointer"
}}
>
Scan QR
</button>

</div>

)

}

export default QRCodePage;