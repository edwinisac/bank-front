import "./authpage.css";
import illustration from "../../assets/illustration.png";
import sideImage from "../../assets/side-image.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {


  const users=[{
    email:"user",
    password:"123"
  }]

const{login}=useAuth();

const[userName,setUserName]=useState("");
const[password,setPassword]=useState("");


const navigate=useNavigate()


const handleChange=(e)=>{
  e.target.type==="text"?setUserName(e.target.value):setPassword(e.target.value);
}

const handleSubmit=(e)=>{
 e.preventDefault();
//  mock validation
 const foundUser=users.find((user)=>user.email===userName && user.password===password);
//  
 if(foundUser){
  navigate("/");
  login(foundUser);

 }
 else{
  alert("invalid credentials");
 }

}





  return (
    <div className="login-container">

      {/* LEFT PANEL */}
      <div className="login-left">
        <div className="left-top">
          <h3 className="logo">☰ Login</h3>
        </div>

        <div className="left-content">
          <h1>Loan Recovery System</h1>
          <p>Manage and track overdue loans efficiently.</p>
        </div>

        <div className="left-image">
          <img src={sideImage} alt="side visual" />
        </div>

        <div className="left-footer">
          <p>Bank Internal System</p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">

        {/* Top Illustration */}
        <div className="right-illustration">
          <img src={illustration} alt="dashboard preview" />
        </div>

        {/* Login Card */}
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="subtitle">Login to continue</p>

          <form className="login-form"  onSubmit={(e)=>handleSubmit(e)}> 
            <input type="text" placeholder="Email / Employee ID" required  onChange={(e)=>handleChange(e)}/>
            <input type="password" placeholder="Password" required onChange={(e)=>handleChange(e)} />

            <div className="login-options">
              <span></span>
              <a href="#">Register User</a>
            </div>

            <button type="submit">Login</button>
          </form>

          <p className="footer-text">Bank Internal System</p>
        </div>

      </div>
    </div>
  );
}