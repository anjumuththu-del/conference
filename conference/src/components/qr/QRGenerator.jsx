import { QRCodeCanvas } from "qrcode.react";

function QRGenerator(){

const bookingId = localStorage.getItem("bookingId");

return(

<div style={{textAlign:"center"}}>

<h3>Your QR Code</h3>

<p>Booking ID: {bookingId}</p>

<QRCodeCanvas value={bookingId} size={200}/>

</div>

)

}

export default QRGenerator