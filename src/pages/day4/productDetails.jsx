import { useParams } from "react-router-dom";

function ProductDetails(){
    const {id}=useParams()

    const products={
        1:{
            name:"Murj",
            image:"https://tse1.mm.bing.net/th/id/OIP.AXGLaG5dyTjooRQUMiJgkgHaJ4?pid=ImgDet&w=195&h=259&c=7&dpr=1.7&o=7&rm=3",
            price:"₹5000"
        },
        2:{
            name:"Waseem",
            image:"https://th.bing.com/th?q=Al%20Waseem%20Perfume%20Caliph%20100%20Ml&pid=ImgDet&w=150&h=150&c=1&p=1&rs=1&t=1&dpr=1.7&mkt=en-in&adlt=demote&o=7&rm=3" ,
            price:"₹2500"
        },
    };

    const pdt=products[id]
    return(
        <div>
            <h1>Product Details</h1>
            <img src={pdt.image} alt={pdt.name} width="200"/>
            
            <h2>{pdt.name}</h2>
            <p>Price:{pdt.price}</p>
        </div>
    )
}
export default ProductDetails;