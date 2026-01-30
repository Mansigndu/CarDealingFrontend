import { FaFacebookF,FaInstagramSquare,FaTwitterSquare,FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";


function Footer() {
    return(
        <div className="bg-[#050B20]/80 w-[90%] mx-auto min-h-[80vh] my-8 flex flex-col  py-10 lg:py-0 lg:flex-row items-center justify-evenly gap-8 rounded-xl text-white">
            <img src="/images/carNewLogo.png" alt="" className="w-[300px]"/>
            <div className="  text-[35px] list-none">Company
                <li className="text-[25px] font-sans"> <Link to={'/Aboutus'}>About us</Link></li>
                <li className="text-[25px] font-sans"> Brands</li>
                <li className="text-[25px] font-sans"> Services</li>
                <li className="text-[25px] font-sans">Terms</li>
                <li className="text-[25px] font-sans"> <Link to={'/Contact'}>Contact Us</Link></li>
            </div>
            <div className=" text-[35px] list-none text-center ">Sale Hours
                <li className="text-[20px] font-sans">Monday – Friday: 09:00AM – 09:00 PM</li>
                <li className="text-[20px] font-sans">Saturday: 09:00AM – 07:00PM
</li>
                <li className="text-[20px] font-sans">Sunday: Closed</li>
                  <div className=" text-[35px] flex flex-col gap-4">Contact With Us
                <div className="flex gap-4 items-center justify-center
                ">
                <FaFacebookF /> <FaInstagramSquare /> <FaTwitterSquare /> <FaLinkedin />
                </div>

            </div>
            </div>
          

        </div>

    )
    
}
export default Footer