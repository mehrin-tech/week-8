import { useContext } from "react";
import { CartContext } from "../../day6/Context/CartContext";

function Cart(){
    const {cart,removeFromCart,decreaseQty,increaseQty,total}=useContext(CartContext)
console.log(cart)
    return(
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Cart Items</h1>
                {cart.length===0?(
                    <p>No items in cart</p>
                ):(
                    <div className="space-y-4">
                        {cart.map((item,index)=>(
                            <div key={index}  className="border p-4 rounded flex gap-4 items-center">
                                <img  src={item.image}  className="h-16"/>
                                <div>
                                    <h2 className="font-semibold">{item.title}</h2>
                                    <p>${item.price}</p>
                                    
                                    <button  onClick={() => removeFromCart(item.id)}
      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">remove item</button>

  <div className="flex items-center gap-3 bg-gray-100 px-3 py-1 rounded-md w-fit">
  
  <button 
    onClick={() => decreaseQty(item.id)}
    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
  >
    -
  </button>

  <span className="font-semibold">{item.quantity}</span>

  <button 
    onClick={() => increaseQty(item.id)}
    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
  >
    +
  </button>
  </div>
  <h2 className="text-xl font-bold mt-4">
  Total: ${total}
</h2>


                                </div>
                                </div>
                        ))}
                    </div>
                )}
           
        </div>
    )
}
export default Cart