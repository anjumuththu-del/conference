import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [phone,setPhone] = useState("");
const [college,setCollege] = useState("");
const [department,setDepartment] = useState("");
const [address,setAddress] = useState("");

const navigate = useNavigate();

const handleRegister = (e)=>{
e.preventDefault();

const user = {
name,
email,
phone,
college,
department,
address
};

localStorage.setItem("user",JSON.stringify(user));

alert("Registration Successful");

navigate("/login");
};

return(

<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh"
}}>

<div style={{
width:"350px",
padding:"30px",
borderRadius:"10px",
boxShadow:"0 0 10px rgba(0,0,0,0.2)",
textAlign:"center"
}}>

<h2>Register</h2>

<form onSubmit={handleRegister}>

<input
type="text"
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
required
style={inputStyle}
/>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
style={inputStyle}
/>

<input
type="text"
placeholder="Phone Number"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
required
style={inputStyle}
/>

<input
type="text"
placeholder="College"
value={college}
onChange={(e)=>setCollege(e.target.value)}
required
style={inputStyle}
/>

<input
type="text"
placeholder="Department"
value={department}
onChange={(e)=>setDepartment(e.target.value)}
required
style={inputStyle}
/>

<textarea
placeholder="Address"
value={address}
onChange={(e)=>setAddress(e.target.value)}
required
style={{
width:"100%",
padding:"10px",
marginTop:"10px"
}}
/>

<button style={btnStyle}>
Register
</button>

</form>

<p style={{marginTop:"15px"}}>

Already Registered? 

<span
onClick={()=>navigate("/login")}
style={{
color:"blue",
cursor:"pointer",
marginLeft:"5px",
fontWeight:"bold"
}}
>
Login
</span>

</p>

</div>

</div>

);

}

const inputStyle={
width:"100%",
padding:"10px",
marginTop:"10px"
};

const btnStyle={
marginTop:"15px",
padding:"10px",
width:"100%",
background:"#2563eb",
color:"white",
border:"none",
cursor:"pointer"
};

export default Register;