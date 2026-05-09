import { Navigate } from "react-router-dom";
function ProtectedRoute({children}){
    const isAuth=localStorage.getItem("isAuth")

    if(isAuth==="true"){
        return children
    }else{
        return <Navigate to="/login"/>
    }
}
export default ProtectedRoute