import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");

const navigate = useNavigate();

const handleLogin = (e)=>{
e.preventDefault();

const savedUser = JSON.parse(localStorage.getItem("user"));

if(
savedUser &&
savedUser.name === name &&
savedUser.email === email
){

localStorage.setItem("userName",name);

navigate("/dashboard");

}else{

alert("Invalid login details");

}

};

return(

<div style={{textAlign:"center",marginTop:"60px"}}>

<h2>Login</h2>

<form onSubmit={handleLogin}>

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
Login
</button>

</form>

</div>

)

}

export default Login;