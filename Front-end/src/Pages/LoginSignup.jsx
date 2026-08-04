import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from "react-hot-toast"
import "./LoginSignup.css"

const LoginSignup = () => {
  const [action,setAction]=useState("Sign Up")
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const navigate=useNavigate()


  const handleSignup=async ()=>{
    let user={name,email,password}

    await fetch("http://localhost:3000/user",{ 
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    })

    toast.success("Signup Successful")
    setName("")
    setEmail("")
    setPassword("")
    
    setAction("Login")
  }

  const handleLogin=async ()=>{
    let res=await fetch("http://localhost:3000/user")
    let data=await res.json()

    let validUser=data.find(
      (user)=>
        user.email=== email &&
        user.password===password
      
    )

    if(validUser){
      console.log("valid");
      localStorage.setItem("user",JSON.stringify(validUser))

      setEmail("")
      setPassword("")
      // toast.success("Login Successful")
      alert("login successful")

      navigate("/")

    }
    else{
      toast.error("Invalid User");
    }

  }

  return (
    <div className='LoginSignup'>
      <div className="loginSignupContainer">
        <h1>{action}</h1>
        <div className="loginSignupFields">
          {
            action==="Sign Up" &&(
              <input className="inputfield" type='text' placeholder='Your Name'value={name} onChange={(e)=>setName(e.target.value)}/>
            )
          }
          <input className="inputfield" type="email" placeholder='Enter your email' value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input className="inputfield" type="password" placeholder='Enter Password' value={password} onChange={(e)=>setPassword(e.target.value)} />

        </div>
        {action === "Sign Up" && (
          <div className="loginSignupAgree">
            <input type="checkbox" />
            <span>By continuing, I agree to the terms of use & privacy policy</span>
          </div>
        )}
        <button onClick={action==="Sign Up"? handleSignup:handleLogin}>{action}</button>
        {action === "Sign Up"?(
          <p className='loginsignuplogin'>
            Already have an account?
            <span onClick={()=>setAction("Login")}>Login here</span>
          </p>
        ):(
          <p className='loginsignuplogin'>
            Create new account.
            <span onClick={()=>setAction("Sign Up")}>Click here</span>
          </p>
        )}
      </div>
    </div>
  )
}

export default LoginSignup