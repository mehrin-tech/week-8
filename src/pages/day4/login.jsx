import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login(){

    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")

    const navigate=useNavigate()

    const handleLogin=()=>{
        if(username==="admin" && password==="1234"){
            localStorage.setItem("isAuth","true")
            navigate("/dashboard")
        }else{
            alert("Invalid username or password")
        }
    }

    return(
        <div  style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "calc(100vh - 60px)",
        backgroundColor: "#f0f2f5",
      
      }}>
         <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "300px",
        }}
      >
            <h1 style={{color:"#007bff"}}>Login </h1>
            <input type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
             style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        /><br/>

            <input type="password" 
            placeholder="Enter password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
             style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}/><br/>

            <button onClick={handleLogin}
            style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}>Login</button>
        </div>
        </div>
    )
}
export default Login