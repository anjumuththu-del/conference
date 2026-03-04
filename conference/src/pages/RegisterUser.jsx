import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterUser(){

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");

const handleRegister = ()=>{

if(name === "" || email === ""){
alert("Enter name and email");
return;
}

localStorage.setItem("username",name);
localStorage.setItem("useremail",email);

alert("Registration Successful");

navigate("/login");

}

return(

<div style={{textAlign:"center",marginTop:"100px"}}>

<h2>Register</h2>

<br/>

<input
type="text"
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<button onClick={handleRegister}>
Register
</button>

</div>

)

}

export default RegisterUser;