import jsPDF from "jspdf";

function CertificateGenerator(){

const bookingId = localStorage.getItem("bookingId");

const downloadCertificate = ()=>{

const doc = new jsPDF();

doc.text("Conference Certificate",60,40);

doc.text("This is to certify that",60,60);

doc.text(`Booking ID : ${bookingId}`,60,80);

doc.text("Successfully attended the conference",40,100);

doc.save("certificate.pdf");

}

return(

<div style={{textAlign:"center"}}>

<button onClick={downloadCertificate}>
Download Certificate
</button>

</div>

)

}

export default CertificateGenerator;