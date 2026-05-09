import { useParams } from "react-router-dom";
import { useEffect,useState } from "react";
import axios from "axios";
import Navbar from "../../../components/Navbar";
import { useContext } from "react";
import {CartContext} from "../../day6/Context/CartContext"
function ProductDetails(){
    const {id}=useParams()
    const {addToCart}=useContext(CartContext)
    const [product,setProduct]=useState({})
    const [loading,setLoading]=useState(true)

    useEffect(()=>{
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then((res)=>{
            setProduct(res.data)
            setLoading(false)
        })
        .catch((err)=>{
            console.log(err)
            setLoading(false)
        })
    },[id]);

    return(
        <div>
          

            {loading?(
                  <p className="text-center mt-5">Loading...</p>
            ):(
                <div className="flex flex-col md:flex-row gap-8 p-8">


                    <div className="flex-1 text-center">
                        <img src={product.image} alt={product.title} className="h-64 mx-auto object-contain "/>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-2xl font-bold">{product.title}</h1>
                        <p className="text-gray-600 mt-3">{product.description}</p>
                        <p className="text-blue-600 text-xl font-bold mt-4">${product.price}</p>
                        <button onClick={()=>addToCart(product)}
                        className="bg-green-500 text-white px-5 py-2 mt-4 rounded hover:bg-green-600 transition">Add to Cart</button>
                    </div>
            </div>)}
        </div>
    )
}
export default ProductDetails