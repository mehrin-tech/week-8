import React,{useState} from "react";

function Counter(){
    const [count,setCount]=useState(0);

    return (
        <div       style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "80vh"
      }}
>
            <h2  style={{
          fontSize: "40px",
          marginBottom: "20px",
          color: "#333"
        }}>Count:{count}</h2>

            <button onClick={()=>setCount(count+1)} style={{
            backgroundColor: "#4caf50",
            color: "white",
            padding: "10px 20px",
            fontSize: "20px",
            border: "none",
            borderRadius: "10px",
            marginRight: "10px",
            cursor: "pointer",
            boxShadow: "0 5px 10px rgba(0,0,0,0.2)"
          }}>+</button>
            <button onClick={()=>{
                if(count>0){
                setCount(count-1)}}}
                 style={{
            backgroundColor: "#f44336",
            color: "white",
            padding: "10px 20px",
            fontSize: "20px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            boxShadow: "0 5px 10px rgba(0,0,0,0.2)"
          }}>-</button>
        </div>
    )
}

export default Counter;