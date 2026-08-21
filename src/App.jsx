import {BrowserRouter,Route,Routes} from "react-router-dom"
import Home from "./pages/Home"
import Product from "./pages/Product"
import Product_Det from "./common/Product_Det"
import Login from "./pages/Login"
import New_Account from "./pages/New_Account"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Profile from "./pages/Profile"
import Order_List from "./pages/Order_List"
import View_Details from "./pages/View_Details"

function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/products" element={<Product/>}/>
          <Route path="/Product_Det/:product_id" element={<Product_Det/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/new_account" element={<New_Account/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/order_list" element={<Order_List/>}/>
          <Route path="/view_details/:order_Id" element={<View_Details/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
