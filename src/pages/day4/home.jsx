//import {BrowserRouter,Routes,Route,Link} from "react-router-dom"

import { useNavigate } from "react-router-dom";
function Home(){
    const navigate=useNavigate()
    return(
        <div><button onClick={() => navigate("/login")}>
        Go to Login
      </button>
            <h1>WELCOME to my Home Page</h1>
            <p>This is our first React Router Home page</p>
        </div>
    )
}
export default Home;