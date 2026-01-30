function Customer() {

    const review = [
        {
            heading: "Great Work",
            para: "“Amazing design, easy to customize and a design quality superlative account on its cloud platform for the optimized performance. And we didn’t on our original designs.”",
            imgage: "/images/review1.png",
            userName: "Leslie Alexander",
            roll:"Facebook"

        },
        {
            
            heading: "Awesome Design",
            para: "“Amazing design, easy to customize and a design quality superlative account on its cloud platform for the optimized performance. And we didn’t on our original designs.”",
            imgage: "/images/review2.png",
            userName: "Floyd Miles",
            roll:"Designer"

        },
         {
            heading: "Good Job",
            para: "“But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system.”",
            imgage: "/images/review3.png",
            userName: "Dianne Russel",
            roll:"Marketing"

        }
    ]
    return (
        <div className="min-h-[80vh] w-full flex flex-col lg:flex-col bg-[#050B20]  items-center lg:items-start justify-center text-white">
            <h1 className="text-[40px] text-center mb-8">What Our Customers Say</h1>
            
           <div className="flex flex-wrap items-center min-h-[60%] gap-8 lg:w-[80%] mx-auto my-7">
             {
                review.map((item) => (
                    <div className="min-h-[65vh] p-6 w-[380px]  lg:w-[30%] flex flex-col items-center justify-evenly gap-2 border-2 rounded-xl text-2xl">
                        <h1 className="font-bold">{item.heading}</h1>
                        <p className="px-4 my-3 text-[17px] lg:text-[20px] font-light  text-gray-200 font-sans">{item.para}</p>
                        <div className="flex text-[18px] mx-2 my-6 gap-3 w-[80%]">

                            <img src={item.imgage} alt="" srcset="" className="rounded-full"/>
                            <h3>{item.userName} <hr /> {item.roll}</h3>
                        </div>

                    </div>
                ))
            }
           </div>
          
        </div>

    )

}
export default Customer
