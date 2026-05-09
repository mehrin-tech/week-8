import {createContext,useState} from "react"

export const CartContext=createContext()

function CartProvider({children}){
    const [cart,setCart]=useState([])

    // const addToCart=(product)=>{
    //     setCart((prev)=>[...prev,product])
    // }
 
    const addToCart=(product)=>{
        setCart((prev)=>{
            const existing=prev.find((item)=>item.id===product.id)

            if(existing){
                return prev.map((item)=>
                item.id===product.id?{...item,quantity:item.quantity+1}:item)
            }else{
                return[...prev,{...product,quantity:1}]
            }
        })

    }
    const increaseQty=(id)=>{
        setCart((prev)=>
            prev.map((item)=>
            item.id===id?{...item,quantity:item.quantity+1} : item)

        )
    }
    const removeFromCart=(id)=>{
        setCart((prev)=>prev.filter((item)=>item.id!==id))
    }

    const decreaseQty=(id)=>{
        setCart((prev)=>
        prev.map((item)=>item.id===id?
    {...item,quantity:item.quantity-1} :item).filter((item)=>item.quantity>0))
    }
    
const total=cart.reduce((total,item)=>total+item.price*item.quantity,0)
   
    return(
        <CartContext.Provider value={{cart,addToCart,total,removeFromCart,increaseQty,decreaseQty}}>
            {children}
        </CartContext.Provider>
    )
}
export default CartProvider