import {
  FaTachometerAlt,
  FaUsers,
  FaCar,
  FaTags,
  FaClipboardList,
  FaMoneyBillWave,
  FaStar,
  FaPlusCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Adminnav() {
  return (
    <div
      className="h-screen fixed left-0 bg-white/70 backdrop-blur-md shadow-xl
      w-[70px] sm:w-[90px] md:w-[250px]
      flex flex-col items-center py-8"
    >
      {/* Logo */}
      <h1 className="font-bold mb-10 text-xl md:text-3xl">
        <span className="hidden md:block">Admin Panel</span>
        <span className="md:hidden">AP</span>
      </h1>

      {/* Menu */}
      <ul className="w-full text-lg font-medium space-y-5 px-3">

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaTachometerAlt />
          <span className="hidden md:inline"> <Link to={'/'}>Dashboard</Link></span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaUsers />
          <span className="hidden md:inline"><Link to="/users"> Users</Link></span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaCar />
          <span className="hidden md:inline"><Link to="/cars"> Car</Link></span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaPlusCircle className="text-green-600" />
          <span className="hidden md:inline">Add Car</span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaTags />
          <span className="hidden md:inline"><Link to="/brands"> Brand</Link></span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaPlusCircle className="text-green-600" />
          <span className="hidden md:inline">Add Brand</span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaClipboardList />
          <span className="hidden md:inline"><Link to="/bookings"> Booking</Link></span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaMoneyBillWave />
          <span className="hidden md:inline"><Link to ="/payments"> Payments</Link></span>
        </li>

        <li className="menu-item flex items-center space-x-3 text-[20px]">
          <FaStar />
          <span className="hidden md:inline"><Link to="/reviews"> Review</Link></span>
        </li>

      </ul>
    </div>
  );
}

export default Adminnav;
