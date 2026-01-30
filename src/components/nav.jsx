import React, { useState, useEffect } from 'react';
import { useContext } from 'react';
import {Link} from 'react-router-dom'
import { AuthContext } from '../context/authContext';
import {FaBars, FaTimes} from 'react-icons/fa';
function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const {auth} = useContext(AuthContext)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        
            <div className={` fixed py-3  mx-auto w-full  flex items-center text-white justify-between ${scrolled ? 'bg-[#050B20]/90 ' : 'bg-gray-600 text-white'} px-10 z-50`}>
                <img src="/images/carNewLogo.png" alt="" className="w-[200px] object-contain" />

                <ul className={`${open ? ' w-full flex flex-col absolute top-20 left-0 bg-[#050B20]/90 lg:hidden py-5 ':'hidden'} lg:flex gap-10 w-[80%] items-center justify-center`}>
                    <li className="hover:border-b-2"><Link to={'/'}>HOME</Link></li>
                    <li className="hover:border-b-2">LISTING</li>
                    <li className="hover:border-b-2"><Link to={'/Aboutus'}>ABOUT</Link></li>
                    <li className="hover:border-b-2"> <Link to={'/Contact'}>CONTACT</Link></li>
                    <li className="hover:border-b-2"><Link to={'/Profile'}>PROFILE</Link>
                    </li>
                  {
                    !auth&&(
                        <>
                          <li> 
                        <button className="py-1 px-8 ring-2 ring-blue-200 rounded-xl lg:ml-20"> <Link to={'/Signin'}> SIGN IN</Link></button>
                    </li>
                    <li> 
                        <button className="py-1 px-8 ring-2 ring-blue-200 rounded-xl"> <Link to={'/Signup'}> SIGN UP</Link>
                        </button>
                    </li>
                        </>
                    )
                  }
                </ul>
                 {!open && <FaBars className='relative  lg:hidden text-2xl' onClick={()=>setOpen(!open)}/>}
                  {open && <FaTimes className='relative lg:hidden text-2xl' onClick={()=>setOpen(!open)}/>}
                  {/* {
                    open && (
                        <>
                         <ul className="flex flex-col w-full gap-10 lg:w-[80%] items-center justify-center absolute top-20 left-0 bg-[#050B20]/90 lg:hidden py-5">
                    <li className="hover:border-b-2"><Link to={'/'}>HOME</Link></li>
                    <li className="hover:border-b-2">LISTING</li>
                    <li className="hover:border-b-2"><Link to={'/Aboutus'}>ABOUT</Link></li>
                    <li className="hover:border-b-2"> <Link to={'/Contact'}>CONTACT</Link></li>
                    <li className="hover:border-b-2"><Link to={'/Profile'}>PROFILE</Link>
                    </li>
                  {
                    !auth&&(
                        <>
                          <li> 
                        <button className="py-1 px-8 ring-2 ring-blue-200 rounded-xl "> <Link to={'/Signin'}> SIGN IN</Link></button>
                    </li>
                    <li> 
                        <button className="py-1 px-8 ring-2 ring-blue-200 rounded-xl"> <Link to={'/Signup'}> SIGN UP</Link>
                        </button>
                    </li>
                        </>
                    )
                  }
                </ul>
                        </>
                    )
                  } */}
            </div>
       
    )
}

export default Nav;
