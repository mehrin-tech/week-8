//Day1
//   import StudentCard from "./pages/day1/StudentCard";
// function App(){
//  const students=[
//  { id: 1, name: "Mehrin", course: "BCA", batch: "2022-2025" },
//   { id: 2, name: "Aisha", course: "BSc", batch: "2021-2024" },
//   { id: 3, name: "Niya", course: "BA", batch: "2020-2023" }
//  ];



//   return(
//     <div>
//        <h1>Students List</h1> 


//       {students.map((student)=>(
//         <StudentCard
//        key={student.id}
//        name={student.name}
//        course={student.course}
//         batch={student.batch}
//         />

//       ))} 

//           </div>
//   )
//  }
//  export default App

//Day2 tasks
//  import {useState} from "react";
//  import Counter from "./pages/day2/counter";

//   import Toggle from "./pages/day2/toggle";
//  import Login from "./pages/day2/login";
// //  import StudentsList from "./pages/day2/studentsList";
// // //import Count from "./components/day2/Count";


// function App(){
//     return(
//         <div>
//             {/* <h1>Counter</h1>
//              <Counter/>  */}
//                {/* <h1>Toggle</h1>
//        <Toggle/>   */}

//        <h1>Login Form</h1>
//        <Login/>

//       {/*  <h1>StudentsList</h1>
//       <StudentsList/>  */}
//         </div>
//     )
// }
// export default App

//  import {useState} from "react";
//  import Light from "./pages/day2/light";

//  function App(){
//     const [on ,setOn]=useState(false)
//     return(
//         <div>
//             <h2>Light</h2>
//             <Light on={on} setOn={setOn} />
//         </div>
//     )
//  }export default App
//============================================================================================================//

// // import Sample from "./components/day3/sample";
// // function App(){
// //   const [on,setOn]=useState(false)
// //   return(
// //     <div>
// //       <h1>Light</h1>
// //       <Light on={on} setOn={setOn}/>
// //     </div>
// //   )
// // }
// // import Cart from "./components/day2/Cart";
// // function App(){
// //   const [count,setCount]=useState(0)
// // return(
// //   <div>
// //     <h1>Shopping</h1>
// //     <Cart count={count} setCount={setCount}/>
// //   </div>
// // )
// // }
// // export default App;
// //“Without props, state is local to the component. With props, state is lifted to the parent and shared with children.”

// // function App(){
// //     return(
// //         <div>
// //             {/* <Count/> */}
// //             <Sample/>
// //         </div>
// //     )
// // }

// //day3 task
// // import useCounter from "./components/day3/sample";

// // function App(){
// //     const [count,increment,decrement,reset]=useCounter(5)
// //      return (
// //     <div>
// //       <h1>{count}</h1>
// //       <button onClick={increment}>+</button>
// //       <button onClick={decrement}>-</button>
// //       <button onClick={reset}>Reset</button>
// //     </div>
// //   );
// // }
//=============================================================================================//
//  import useFetch from "./pages/day3/Fetch";
//  function App(){
//  const {data,load,error}=useFetch(
// // //    // "https://fakestoreapi.com/products"
//    "https://api.escuelajs.co/api/v1/products"
//  )

//  if(load) return <h2>Loading...</h2>

//  if(error) return <h2>Error:{error}</h2>

// return(
//     <div>
//         <h1>products</h1>
//         {data.map(pdt=>(
//             <div key={pdt.id}>
//                 <h3>Title:{pdt.title}</h3>
//                 <p>Price ₹{pdt.price}</p>
//             </div>

//         ))}
//     </div>
// )
// }
// export default App;



// //day4 task


// import {  Routes, Route, Link, Navigate } from "react-router-dom"
// import Home from "./pages/day4/home";
// import About from "./pages/day4/about";
// import Products from "./pages/day4/products";
// import ProductDetails from "./pages/day4/productDetails";
// import Dashboard from "./pages/day4/dashboard";
// import Login from "./pages/day4/login";
// import ProtectedRoute from "./pages/day4/protectedRoute";
// function App() {
//     return (
//         // <BrowserRouter>

// <>
//             <Routes>
//                 <Route path="/" element={<Navigate to="/login" />} />
//                 <Route path="/login" element={<Login />} />


//                 <Route path="/dashboard" element={
//                     <ProtectedRoute>
//                         <Dashboard />
//                     </ProtectedRoute>
//                 }>
//                                     <Route path="home" element={<Home />} />

//                     <Route path="about" element={<About />} />

//                     <Route path="products" element={<Products />} />
//                     <Route path="products/:id" element={<ProductDetails />} />
//                 </Route>
//             </Routes>
//         {/* </BrowserRouter> */}
//         </>
//     )
// }
// export default App;


//day5 task


// import {Routes,Route} from "react-router-dom"
// import { lazy,Suspense } from "react";
// import Spinner from "./pages/day5/spinner"
// // import Home from "./pages/";

// import Navbar from "./pages/day5/Navbar";
// const Home=lazy(()=>new Promise(resolve=>{setTimeout(()=>resolve(import('./pages/day5/pages/Home')),3000)}))
// const Cart=lazy(()=>new Promise(resolve=>{ setTimeout(()=>resolve(import('./pages/day5/pages/Cart')),3000)}))
// function App(){
//     return(
        
//         <div>
//             <h1>My Shop</h1>
//         <Navbar/>
//             {/* <Suspense fallback={<h2 style={{textAlign:"center"}}>Loading...</h2>}>  */}
//             <Suspense fallback={<Spinner />}>
           
//                  <Routes>
//                     <Route path='/' element={<Home/>}/>
//                      <Route path='/cart' element={<Cart/>}/>
//                  </Routes>
//              </Suspense>
//          </div>
//      )
//  }
//  export default App
//================================================================================================//


//Day6 task
import {useState } from "react"

import Products from "./pages/day6/pages/Products"
import Navbar from "./components/Navbar"
import ProductDetails from "./pages/day6/pages/ProductsDetails"
import { Routes,Route,Navigate } from "react-router-dom"
import Cart from "./pages/day6/pages/Cart"
import Login from "./pages/day6/pages/Login"
import { useContext } from "react"
import { AuthContext } from "./pages/day6/Context/AuthContext"
import ProtectedRoute from "./pages/day6/Routes/ProtectedRoute"
import Home from "./pages/day6/pages/Home"
import NotFound from "./pages/day6/pages/NotFound"
function App(){
const [search,setSearch]=useState("")
const {isAuth}=useContext(AuthContext)

    return(
        <div>
            
           
            <Navbar search={search} setSearch={setSearch}/>
           
          
            <Routes>
                <Route path="/" element={<Home  search={search} name={name}/> } />
                <Route path="/login" element={<Login />} />

                <Route path="/products" element={
                    <ProtectedRoute>
                    
                    <Products search={search}/>
                    </ProtectedRoute>}/>
                <Route path="/product/:id" element={<ProtectedRoute><ProductDetails />
                </ProtectedRoute>}/>
                <Route path='/cart' element={
                    <ProtectedRoute>
                    <Cart />
                   
                    </ProtectedRoute>}/>
                    <Route path="*" element={<NotFound />} />
            </Routes>
           
           
        </div>
    )
}
export default App

