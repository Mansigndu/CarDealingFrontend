function Profile() {
    return(
        <>
        <div className=" h-auto lg:h-[100vh] min-w-full flex flex-col lg:flex-col items-center bg-gradient-to-r from-blue-300 via-gray-200 to-pink-300 justify-evenly text-white">
        
    <img  className ="size-50 z-10 rounded-full  transition-transform duration-200 hover:scale-120" src="/images/car11.png" alt="" srcset="" />
        
        <div className="h-auto lg:h-[50vh] min-w-[30%] rounded-2xl border-4 py-10  -mt-25 border-gray-200 text-black flex flex-col items-center p-4 gap-4 bg-slate-50 ">
            <h1 className="text-[35px] text-pink-400 ">PROFILE</h1>
            <label for="">NAME:
                <input
                type="text" placeholder="" className="mx-10 my-2 px-4 rounded-lg border-2"/>

                
                </label>
            
            <label for="">ADDRESS:
                <input
                type="text"
                placeholder=""
                className="mx-10 my-2 px-4 rounded-lg border-2"
                />
                 </label>
            <button className="mx-30 my-2 px-4 mt-6 rounded-lg border-2 hover:bg-pink-300 ">SUBMIT</button>
        </div>
    </div>
    
  
</>

  )  

    
}
export default Profile