import React,{useState} from "react";

function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [errors,setErrors]=useState({})

   function validation(){
    let newErrors={}
    if(!email.includes("@")){
        newErrors.email="Invalid email"
    }
    if(password.length<6){
        newErrors.password="Password must be at least 6 characters"
    }
    return newErrors
   }

   function handleSubmit(e){
    e.preventDefault()
    const validationErrors=validation()

    if(Object.keys(validationErrors).length>0){
        setErrors(validation)
    }else{
        console.log("Login Success")
        setErrors({})
    }
   }

    return(
        <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh"
      }}>
         <div
        style={{
          border: "1px solid #ddd",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
          width: "300px",
          textAlign: "center"
        }}
      >
            <h2 style={{ marginBottom: "20px" }}>Login Form</h2>
            <form onSubmit={handleSubmit}>
                <input 
  type="email"
  placeholder="Enter Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
/>
            {errors.email && <p>{errors.email}</p>}
 
        <br/><br/>
         <input
          type="password"
          name="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          placeholder="Enter Password"
           style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "5px",
              border: "1px solid #ccc"
            }}
        />
         {errors.password && <p>{errors.password}</p>}
        <br/> <br/>

        <button type="submit"  style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px"
            }}>Login</button>
            </form>
        </div>
        </div>
    )
}

export default Login;