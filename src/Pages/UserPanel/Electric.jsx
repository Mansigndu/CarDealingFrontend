import { MdOutlineArrowOutward } from "react-icons/md";

function Electric() {
    return(
        <>
        <div className="min-h-[80vh] w-full flex flex-col lg:flex-row py-7 bg-white/50  items-center justify-evenly ">
            <div className="h-inherit px-8 lg:px-0 lg:w-[30%] shadow-2xl">
                <h1 className="text-[50px] ">Why Electric <br />Vehicles?</h1>
                <p>We are committed to providing our customers with exceptional
service, competitive pricing, and a wide range of.</p>
<button className="px-1 py-2 mx-2 my-4 border-1 rounded-xl hover:bg-gray-300 flex items-center gap-1">Get Started <MdOutlineArrowOutward /></button>

            </div>
            <div className="h-inherit lg:w-[40%] flex flex-col   items-center justify-evenly">
                <div className="flex-col flex lg:flex-row items-center
                ">
                <div className=" shadow-2xl w-[60%] lg:w-[50%] p-6 lg:m-2 mb-8 mt-4">
                    <img src="/images/f1.svg.png" alt="" srcset="" />
                    <h1 className="text-[24px] mb-2">Special Financing Offers</h1>
                    <p className="text-[12px]">Our stress-free finance department that can
find financial solutions to save you money.</p>
                </div>
                <div className="shadow-2xl w-[60%] lg:w-[50%] lg:m-2 p-6 mb-8">
                    <img src="/images/f2.svg.png" alt="" srcset="" />
                    <h1 className="text-[24px] mb-2">Trusted Card Dealership</h1>
                    <p className="text-[12px]">Our stress-free finance department that can
find financial solutions to save you money.</p>
                </div>
                </div>
                <div className="flex items-center flex-col lg:flex-row">
                <div className=" shadow-2xl  w-[60%] lg:w-[50%] lg:m-2 p-6 mb-8">
                    <img src="/images/f3.svg.png" alt="" srcset="" />
                    <h1 className="text-[24px] mb-2">Transparent Pricing</h1>
                    <p className="text-[12px]">Our stress-free finance department that can
find financial solutions to save you money.</p>
                </div>
                <div className=" shadow-2xl w-[60%] lg:w-[50%] lg:m-2 p-6">
                    <img src="/images/f4.svg.png" alt="" srcset="" />
                    <h1 className="text-[24px] mb-2"
                    >Expert Car Service</h1>
                    <p className="text-[12px]">Our stress-free finance department that can
find financial solutions to save you money.</p>
                </div>
                </div>

            </div>

        </div>
        </>
    )
    
}
export default Electric