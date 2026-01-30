import axios from "axios";
import { useContext } from "react";
import { useState } from "react";
import { AuthContext } from "../../context/authContext";


function Signin(){
    const [formData, setFormData] = useState({
        email:"",
        password:""
    })
    function handleChange(e) {
        const{name,value} = e.target
        setFormData(()=>({
            ...formData,
            [name]:value
        }))
        
    }
    const {setAuth, setType} = useContext(AuthContext)
    async function handleSubmit(e) {
       e.preventDefault()
       console.log(formData);
       try {
        const response = await axios.post(`${import.meta.env.VITE_SERVER}/user/login`,formData)
        console.log(response)
        alert(response.data.Message)
        localStorage.setItem('token',JSON.stringify(response.data.data))
        localStorage.setItem('type',JSON.stringify(response.data.data.userType))
        setAuth(response.data.data.token)
        setType(response.data.data.userType)
        setFormData({
            email:"",
            password:""
        })
        
        
       } catch (error) {
        console.log(error);
        alert(error?.response?.data?.Message)
        
        
       }
       
    }
    

     






    return(

        <div className="min-h-screen w-full flex flex-col items-center justify-center ">
            
           <form  onSubmit={handleSubmit} className="w-[90%] flex items-center justify-center" >
             <div className=" flex flex-col gap-8  items-center justify-center h-[50vh] w-[30%] bg-white/60 rounded-2xl">
            <h1 className="text-[40px] text-[#050B20]/70">Sign In
            </h1>
            <input className="border p-2 rounded-2xl" type="email" placeholder="email" name="email" value={formData.email} onChange={handleChange} />
            <input className="border p-2 rounded-2xl" type="text" placeholder="password" name="password" value={formData.password} onChange={handleChange}/>
            <button className="border px-6 py-2 rounded-xl text-[20px] hover:bg-[#050B20]/80 hover:text-white">Login</button>
            </div>
           </form>
            </div> 
    )
}
export default Signin;
