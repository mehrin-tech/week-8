import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import ProductCard from "../ProductCard";

function Home(){
    const {addToCart}=useContext(CartContext)


    const products=[
          { id: 1, name: "Shirt",price:2000 ,image:'https://tse3.mm.bing.net/th/id/OIP.APUCDXUFTrAWkgStVKeTPQHaFm?pid=ImgDet&w=192&h=144&c=7&dpr=1.7&o=7&rm=3'},
    { id: 2, name: "Shoes",price:3500 ,image:'https://tse2.mm.bing.net/th/id/OIP.7hD2WRFJbKzL7pXxUjyatQHaFD?rs=1&pid=ImgDetMain&o=7&rm=3'},
    {id:3,name:"Belt",price:300,image:'https://tse2.mm.bing.net/th/id/OIP.L6eXgQ0ZH6Y8g8eb1gGgbwHaHa?pid=ImgDet&w=183&h=183&c=7&dpr=1.7&o=7&rm=3'},
    {id:4,name:"Sunglass",price:4000,image:'https://tse2.mm.bing.net/th/id/OIP.TE7zhFoK-HwplROIlbqy5wHaJN?pid=ImgDet&w=195&h=242&c=7&dpr=1.7&o=7&rm=3'}
    ]
    return(
        <div  style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)", // 4 columns
          gap: "20px",
          padding: "20px"
        }}>
            
            {products.map((item)=>(
                // <div key={item.id}>
                //     <h3>{item.name}</h3>
                //     <p>{item.price}</p>
                //     <button onClick={()=>addToCart(item)}>Add to Cart</button>

                // </div>
                <div  style={{
              border: "1px solid #ccc",
              padding: "15px",
              textAlign: "center",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}>
                <ProductCard key={item.id} product={item}  addToCart={addToCart}/>
                </div>
            ))

            }
        </div>
    )
}
export default Home