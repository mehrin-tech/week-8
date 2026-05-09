import Navbar from "../../../components/Navbar";
import { useState ,useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Products({search}){
const navigate=useNavigate()
  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(false)

  useEffect(()=>{
   axios.get("https://fakestoreapi.com/products")
   .then((res)=>{
    setProducts(res.data);
    setLoading(false)
   })
   .catch((err)=>{
    console.log(err);
    setError(true);
    setLoading(false);
   })
  },[])
    return(
        <div className="bg-gray-100">
            
            {loading && <p className="text-center mt-5">Loading...</p>}

            {error && <p className="text-center text-red-500">Error loading data</p>}
            <h4>Featured Products</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
             
             {products.filter((item)=>
            item.title.toLowerCase().includes(search.toLowerCase() ))
            .map((item)=>(
                <div key={item.id} className="border p-4 rounded shadow">
                    <img src={item.image} alt={item.title} className="h-32 mx-auto object-contain" />
                    <h2 className="mt-2 text-sm font-semibold text-gray-800 line-clamp-2">{item.title}</h2>
                    <p className="text-blue-600 font-bold text-lg mt-1">${item.price}</p>
                     <button onClick={()=>navigate(`/product/${item.id}`)}  className="bg-blue-500 text-white px-3 py-1 mt-2 rounded hover:bg-blue-600 transition">View Details</button>
                </div>
            ))}
            </div>
        </div>
    )
}
export default Products