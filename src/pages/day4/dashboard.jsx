import {Link,Outlet, useNavigate } from "react-router-dom"

function Dashboard(){

    const navigate=useNavigate()
    const handleLogout=()=>{
        localStorage.removeItem("isAuth")
        navigate("/login")
    }
     const cardStyle = {
    display: "inline-block",
    padding: "12px 20px",
    margin: "10px",
    borderRadius: "10px",
    backgroundColor: "#4CAF50",
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    transition: "0.3s",
  };

  const containerStyle = {
    textAlign: "center",
    marginBottom: "20px",
  };
    return (
        <div>
           
                <nav style={containerStyle}>
                        <Link to="/dashboard/home" style={cardStyle}>Home</Link>|
                        <Link to="/dashboard/about" style={cardStyle}>About</Link>|
                       <Link to="/dashboard/products" style={cardStyle}>Products</Link>|
                       <Link to="/dashboard" style={cardStyle}>Dashboard</Link>|
                       <button onClick={handleLogout} style={cardStyle}>Logout</button>
                        </nav>
                        
                        <Outlet/>
            
        </div>
    )
}
export default Dashboard