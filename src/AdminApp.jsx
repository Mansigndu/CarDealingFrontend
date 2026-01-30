import { Route, Routes } from "react-router-dom";
import Admin from "./Pages/AdminPanel/adminpanel";
import Adminnav from "./components/adminnav";
import Users from "./Pages/AdminPanel/Users";
import Bookings from "./Pages/AdminPanel/booking";
import Cars from "./Pages/AdminPanel/car";
import Brands from "./Pages/AdminPanel/brand";
import Payments from "./Pages/AdminPanel/payment";
import Reviews from "./Pages/AdminPanel/review";



function AdminApp() {
    return (
        <>
            <Adminnav/>
            <div className="w-[80%] ml-[20%]">
                <Routes>
                    <Route path='/' element={<Admin />} />
                    <Route path='/users' element={<Users />} />
                    <Route path='/bookings' element={<Bookings />} />
                    <Route path='/cars' element={<Cars/>} />
                    <Route path='/brands' element={<Brands/>} />
                    <Route path='/payments' element={<Payments/>} />
                    <Route path='/reviews' element={<Reviews/>} />



                </Routes>
            </div>

        </>
    )

}
export default AdminApp;
