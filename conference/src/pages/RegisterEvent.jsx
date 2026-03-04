import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterEvent(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");

const navigate = useNavigate();

const handleRegister=(e)=>{

e.preventDefault();

const bookingId = "EVT"+Math.floor(Math.random()*100000);

alert("Event Registered Successfully");

navigate("/qr-ticket",{state:{bookingId}});

};

return(

<div style={{textAlign:"center",marginTop:"60px"}}>

<h2>Event Registration</h2>

<form onSubmit={handleRegister}>

<input
type="text"
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
style={{padding:"10px",margin:"10px"}}
/>

<br/>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={{padding:"10px",margin:"10px"}}
/>

<br/>

<button style={{padding:"10px 20px"}}>
Register
</button>

</form>

</div>

)

}

export default RegisterEvent;