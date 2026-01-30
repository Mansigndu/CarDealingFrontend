import { FaFacebookF, FaInstagramSquare, FaTwitterSquare, FaLinkedin } from "react-icons/fa";



function Contact() {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center">
            <h1 className="text-[90px] text-white">Contact Me</h1>

            <div className="flex flex-wrap gap-4  text-[30px] mt-10 ">
                <div className="p-8 bg-white/60 shadow-md flex flex-col items-center ">

                    <FaFacebookF color="blue"/>
                    <h2>Facbook us</h2>
                </div>
                <div className="p-8 bg-white/60 shadow-md flex flex-col items-center ">

                    <FaInstagramSquare color="pink"/>
                    <h2>Instagram Us</h2>
                </div>

                <div className="p-8 bg-white/60 shadow-md flex flex-col items-center ">

                    <FaTwitterSquare fill="black"/>
                    <h2>Twiter Us</h2>
                </div>
                <div className="p-8 bg-white/60 shadow-md flex flex-col items-center ">

                    <FaLinkedin fill="blue" />
                    <h2>Linkedlin Us</h2>
                </div>
            </div>


        </div>

    )

}
export default Contact;
