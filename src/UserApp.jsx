import { Route, Routes } from "react-router-dom"
import Hero from "./Pages/UserPanel/Hero"
import Nav from "./components/nav"
import Aboutus from "./Pages/UserPanel/Aboutus"
import Contact from "./Pages/UserPanel/Contact"
import Signin from "./Pages/UserPanel/Signin"
import Signup from "./Pages/UserPanel/Signup"
import Footer from "./components/Footer"
import Profile from "./Pages/UserPanel/profile"

function UserApp() {
 

  return (
   <div >
<Nav/>
   <Routes>
    <Route path="/" element={<Hero/>}/>
    <Route path="/Aboutus" element={<Aboutus/>}/>
    <Route path="/Contact" element={<Contact/>}/>
    <Route path="/Signin" element={ <Signin/> }/>
    <Route path="/Signup" element={ <Signup/> }/>
    <Route path="/Profile" element={ <Profile/> }/>




    
   </Routes>
   
<Footer/>
   </div>
  )
}

export default UserApp
