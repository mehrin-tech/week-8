 import { useState,useEffect } from "react";

// function useFetch(url){
//     const [data,setData]=useState([])
//     const [load,setLoad]=useState(true)
//     const [error,setError]=useState(null)

//     useEffect(()=>{
//         async function fetchData(){
//             try{
//                 setLoad(true)
//                 const res=await fetch(url)

//                 if(!res.ok){
//                     throw new Error("failed to fetch data")
//                 }
//                 const result=await res.json()
//                 console.log("res:",result)
//                 setData(result)
//             }catch(err){
//                 setError(err.message)
//             }finally{
//                 setLoad(false)
//             }
//         }
//         fetchData()
//     },[url])
//     return {data,load,error}
// }


// export default useFetch;

import axios from "axios";
function useFetch(url){

    const [data,setData]=useState([])
    const [load,setLoad]=useState(true)
    const [error,setError]=useState(null)

    useEffect(()=>{
        async function fetchData() {
            try{
                setLoad(true)

                const res=await axios.get(url)

                console.log('res:',res.data)
                setData(res.data)
            }catch(err){
                setError(err.message)
            }finally{
                setLoad(false)
            }
        }
        fetchData()
    },[url])

    return {data,load,error}
}

export default useFetch;