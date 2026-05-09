import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

function Cart(){
    const {cart}=useContext(CartContext)

    return(
        <div>
            <h2>Cart Page</h2>

            {cart.length===0?(
                <p>No items</p>) :(
                    cart.map((item,index)=>(
                        <div  key={index}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
                <img src={item.image} alt={item.name}  style={{
                width: "80px",
                height: "80px",
                objectFit: "cover"
              }}/>
                      <div>
                      <p>{item.name}</p>
                      <p>{item.price}</p>
                        </div>
                      </div>
                    ))
                )
            }
        </div>
    )
}
export default Cart