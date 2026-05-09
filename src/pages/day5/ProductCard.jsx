import React from "react";

const ProductCard=React.memo(({product,addToCart})=>{
    console.log("rendered",product.name)

    return(
        <div>
            <img src={product.image} alt={product.name}  style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px"
        }}/>
            <h3>{product.name}</h3>
            <p>{product.price}</p>

            <button onClick={()=>addToCart(product)}>Add to Cart</button>
        </div>
    )
})

export default ProductCard