import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home(){

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [phone,setPhone] = useState("");
const [college,setCollege] = useState("");
const [dept,setDept] = useState("");

const handleRegister = () => {

if(name==="" || email===""){
alert("Please fill required details");
return;
}

localStorage.setItem("username",name);
localStorage.setItem("useremail",email);
localStorage.setItem("phone",phone);
localStorage.setItem("college",college);
localStorage.setItem("department",dept);

alert("Registration Successful");

navigate("/login");

}

return(

<div style={{textAlign:"center",marginTop:"80px"}}>

<h1>Conference Attendance System</h1>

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

<input
type="text"
placeholder="Phone Number"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

<br/><br/>

<input
type="text"
placeholder="College Name"
value={college}
onChange={(e)=>setCollege(e.target.value)}
/>

<br/><br/>

<input
type="text"
placeholder="Department"
value={dept}
onChange={(e)=>setDept(e.target.value)}
/>

<br/><br/>

<button onClick={handleRegister}>
Register
</button>

<br/><br/>

<p>
Already Registered?{" "}
<span
style={{color:"blue",cursor:"pointer"}}
onClick={()=>navigate("/login")}
>
Login
</span>
</p>

</div>

)

}

export default Home;