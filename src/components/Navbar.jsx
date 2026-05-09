import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../pages/day6/Context/AuthContext";
function Navbar({search,setSearch}){
    const navigate=useNavigate()
    const {logout}=useContext(AuthContext)

    const handleLogout=()=>{
        logout()
        navigate('/')
    }
    return(
        <div className="flex justify-between items-center bg-blue-900 text-white h-12 px-3 rounded-xs">
            <h1  className="text-xl font-bold cursor-pointer text-gray-200"
            onClick={()=>navigate("/products")}>Product Explorer
            </h1>

            {/* //rightSide */}
            <div className="flex gap-4">
                  <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search Products..."
     className="px-2 h-6 rounded-md text-black outline-none border border-gray-300 focus:ring-2 focus:ring-blue-300"/>
                {/* <button onClick={()=>navigate('/products')}>Products</button> */}
                <button onClick={()=>navigate("/cart")}>Cart</button>
                <button onClick={()=>navigate('/login')}>Login</button>
                <button onClick={handleLogout}>Logout</button>
            </div>

        </div>
    )
}

export default Navbar;