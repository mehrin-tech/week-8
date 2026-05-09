import React, {useState} from "react";
function Toggle(){
    const [show,setShow]=useState(true)

    return (
        <div style={{display:'flex',
                flexDirection:"column",
                alignItems:"center",
                justifyContent:'center',
                height:'80vh' 
        }}>
            <button 
             onClick={()=>setShow(!show)} style={{ backgroundColor: "#4caf50",
          color: "white",
          padding: "18px 40px",
          fontSize: "28px",
          border: "none",
          borderRadius: "20px",
          cursor: "pointer",
          boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
          transition: "0.3s"}}>Toggle</button>

            {show && <h2  style={{
            marginTop: "40px",
            fontSize: "36px",
            color: "#555"
          }}>Hello Good Morning</h2>}
        </div>
    )
}

export default Toggle;