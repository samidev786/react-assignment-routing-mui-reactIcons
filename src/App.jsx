import Home from "./components/home"
import Login from "./components/login"
import Signup from "./components/signup"
import Products from "./components/products"
import ProductDetails from "./components/productDetails"
import { Routes,Route } from "react-router-dom"

const App = () => {
return(
  <Routes>
    <Route path='/' element={<Home />}></Route>
    <Route path='/signup' element={<Signup/>}></Route>
    <Route path="/login" element={<Login/>}></Route>
    <Route path="/products" element={<Products/>}></Route>
    <Route path="/products/:id" element={<ProductDetails/>}></Route>
    <Route path="*" element={<h1>404 No Page Found</h1>}></Route>
  </Routes>
)
}

export default App