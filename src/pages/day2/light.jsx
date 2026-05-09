import { useState } from "react";

// function Light(){
//     const [on,setOn]=useState(false)

//     return(
//         <div style={{
//             backgroundColor:on?"Yellow":"Black",
//         padding: "20px",
//         textAlign: "center",
//         borderRadius: "10px",
//         width: "500px",
        
//         }}>
//             <h1 style={{color:on?"black":"white"}}>Toggle:{on?"lightOn":"LightOff"}</h1>
//             <br/>
//             <button onClick={()=>setOn(!on)}>on/off</button>
//         </div>
//     )
// }
//with props instead of destructuring
function Light(props){
    

    return(
        <div style={{
            backgroundColor:props.on?"Yellow":"Black",
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
        width: "500px",
        
        }}>
            <h1 style={{color:props.on?"black":"white"}}>Toggle:{props.on?"lightOn":"LightOff"}</h1>
            <br/>
            <button onClick={()=>props.setOn(!props.on)}>on/off</button>
        </div>
    )
}




export default Light;