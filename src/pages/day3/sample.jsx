// import { useState,useEffect } from "react"


// //useEffect example:-
// function Count(){
// const [count,setCount]=useState(0)

// useEffect(()=>{
//     console.log("mounting",count)
//     console.log('updateing count:',count)
//     return(()=>{//ithaan cleanup function ,it is used for clean or remove previous effect.
//     console.log('unmounted');
    
// })
// },[count])
// return(
//     <div>
//           <h1>{count}</h1>

//       <button onClick={() => setCount(count + 1)}>
//         Increase
//       </button>

//         <button onClick={() => setCount(count - 1)}>
//         Decrease
//       </button>
//     </div>
// )
// }

// export default Count;
// //“useEffect runs after render, and its cleanup function runs before the next effect or when the component unmounts.”
// //“Without a dependency array, useEffect runs after every render. With an empty array, it runs only once after the initial render. With dependencies, it runs whenever the specified values change.”

// //*cleanup function when runs:-1)componont remove cheyyumbol and next effct run cheyyunnathinu munb.
// //“A cleanup function in useEffect is a function returned from the effect that runs before the next effect execution or when the component unmounts. It is used to clean up side effects like timers, subscriptions, or event listeners.”Cleanup function use cheyyunnath old effects remove cheyyan vendi aanu, memory leaks avoid cheyyan vendi aanu.prevent duplicate effects.


//useRef:-
// import { useEffect, useRef } from "react";
// function Sample(){
//   const inpRef=useRef()

//   // const handliClick=()=>{
//   //   countRef.current++
//   //   console.log(countRef.current);
    
//   // }
//   useEffect(()=>{
//     inpRef.current.focus()
//     console.log(inpRef.current)
//   },[])

//   return(
//     // <>
//     // <h1>Count:{countRef.current}</h1>
//     // <button onClick={handliClick}>Click</button>
//     // </>
//     <div>
//       <input ref={inpRef}/>
//     </div>
//   )
// }
// export default Sample
//react didnt track useRef only track importnt things useState and props.becse performace effect chyyum app slow aakum,ithoru obj aan.consolil valu update aakum but UI not re-render.

import { useState,useEffect,useRef } from "react";

// function Sample(){
// const [count,setCount]=useState(0)

// const prevRef=useRef()
// useEffect(()=>{
//   prevRef.current=count
  
// },[count])

// return(
//   <div>
//     <h1>Current:{count}</h1>
//     <h2>Previous:{prevRef.current}</h2>

//     <button onClick={()=>setCount(count+1)}>Increase</button>
//   </div>
// )
// }

// function Sample(){
// const [count,setCount]=useState(0)

// const timerRef=useRef(null)

// const startTimer=()=>{
//   if(timerRef.current) return

//   timerRef.current=setInterval(()=>{
//     setCount((prev)=>prev+1)
//   },1000)
// }
// const stopTimer=()=>{
//   clearInterval(timerRef.current)
//   timerRef.current=null
// }
//  return (
//     <div>
//       <h2>Count: {count}</h2>

//       <button onClick={startTimer}>Start</button>
//       <button onClick={stopTimer}>Stop</button>
//     </div>
//   );
// }
// function useCounter(){
//   const [count,setCount]=useState(0)

//   function increment(){
//     setCount(prev=>prev+1)
//   }

//   function decrement(){
//    // setCount(prev=>prev-1>0?prev-1:0)
//    setCount(prev=>Math.max(prev-1,0))
//   }

//   function reset(){
//     setCount(0)
//   }
//   return [count,increment,decrement,reset]
// }
// export default useCounter