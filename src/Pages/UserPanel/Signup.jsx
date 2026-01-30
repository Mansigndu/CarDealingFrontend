import axios from "axios";
import { useState } from "react";





function Signup(){
    const[formData,setFormData]=useState({
        name:"",
        email:"",
        password:""
    });

    function handleChange(e){
        const {name,value}=e.target;
        setFormData(()=>({
            ...formData,
            [name]:value
        }))
        
            
    }

    async function handleSubmit(e){
            e.preventDefault();
            console.log(formData);
            try {
            const response = await axios.post(`${import.meta.env.VITE_SERVER}/user`,formData)
            console.log(response);
            alert(response.data.Message)
            setFormData({
                 name:'',
        email:'',
        password:''
            })
            
        } catch (error) {
            console.log(error);
            alert(error?.response?.data?.Message || "Something Error")
            
        }
        }


        

       


    return(

        <div className="min-h-screen lg:min-h-screen w-full flex flex-col items-center justify-center ">

            <form className="w-[90%] lg:w-[40%] rounded-2xl flex flex-col items-center justify-center" onSubmit={handleSubmit}>
            <div className=" flex flex-col gap-8  items-center justify-center h-[70vh] w-[80%] bg-white/60 rounded-2xl">
            <h1 className=" text-[30 px] lg:text-[40px] text-[#050B20]/70">Sign Up
            </h1>
            
            
            <input className="border p-2 rounded-2xl w-[80%] " type="text" placeholder="name" name="name"  value={formData.name} onChange={handleChange}/>
            <input className="border p-2 rounded-2xl w-[80%] " type="text" placeholder="email" name="email" value={formData.email} onChange={handleChange} />
            <input className="border p-2 rounded-2xl w-[80%]" type="text" placeholder="password" name="password" value={formData.password} onChange={handleChange}/>
            <button className="border px-6 py-2 rounded-xl text-[20px] hover:bg-[#050B20]/80 hover:text-white">Register</button>
           
            </div>
            </form>
             
            </div> 
    )
}
export default Signup;
