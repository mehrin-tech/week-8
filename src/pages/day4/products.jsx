import {Link} from "react-router-dom"
function Products(){
    return(
        <div >
            <h1>Products</h1>
            <h3>Perfumes</h3>
            <div style={{display:"flex",gap:"40px", justifyContent:"center"}}>
            <Link to="/dashboard/products/1">
            <img src="https://tse1.mm.bing.net/th/id/OIP.AXGLaG5dyTjooRQUMiJgkgHaJ4?pid=ImgDet&w=195&h=259&c=7&dpr=1.7&o=7&rm=3" alt="Murj" width="150"/><br/>Murj</Link><br/>
            <Link to="/dashboard/products/2">
            <img src="https://th.bing.com/th?q=Al%20Waseem%20Perfume%20Caliph%20100%20Ml&pid=ImgDet&w=150&h=150&c=1&p=1&rs=1&t=1&dpr=1.7&mkt=en-in&adlt=demote&o=7&rm=3" width="150"/><br/>Waseem</Link>
            </div>
        </div>
    )
}
export default Products;