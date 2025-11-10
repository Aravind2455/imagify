import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/imagify-assets/assets/assets'
import { AppContext } from '../context/AppContext';
import { motion } from 'motion/react';
import axios from 'axios';
import { toast } from 'react-toastify';
const Login = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { backendUrl, setToken, setUser } = useContext(AppContext)
    const [status, setStatus] = useState("Sign Up");
    const { displayForm, setDisplayForm } = useContext(AppContext)

    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style = 'unset'
        }

    }, [])

    const loginHandller = async (event) => {
        event.preventDefault()
        

            if(status === 'Login'){
                try {
                    const response = await axios.post(backendUrl + '/api/user/login',
                        {
                            email,
                            password
                        })

                    if (response.data.success) {
                        toast.success(`${response.data.user.name}`);
                        setToken(response.data.token);
                        setUser(response.data.user);
                        localStorage.setItem("token", response.data.token);
                        setDisplayForm(false)
                        setEmail("");
                        setPassword("");
                    } else {
                        toast.error(response.data.message)
                    }

                } catch (error) {
                    console.log(error);

                }

            }else{
                try {
                    const response = await axios.post(backendUrl + '/api/user/register' , {
                        name,
                        email,
                        password
                    })

                    if(response.data.success){
                        setToken(response.data.token);
                        localStorage.setItem('token' , response.data.token);
                        setUser(response.data.user);
                        setName("");
                        setEmail("");
                        setPassword("");
                        setDisplayForm(false);
                    }else{
                        toast.error(response.data.message)
                    }

                } catch (error) {
                    console.log(error);          
                }
            }
            
                
        
    }

    return (
        <div className='fixed  z-10 top-0 left-0 right-0 bottom-0 backdrop-blur-md bg-black/30  flex justify-center items-center  ' >
            <motion.form onSubmit={loginHandller}
                /* initial={{ y: 50 }}
                whileInView={{ y: 0 }} */
                initial={{scale : 0}}
                whileInView={{scale : 1}}
                viewport={{ once: true }}
                className='relative bg-white p-10 rounded-xl text-slate-500 ' >
                <h1 className='text-center text-2xl text-neutral-700 font-medium ' >{status}</h1>
                <p className='text-sm' >Welcome back ! Please {status} to continue</p>
                {
                    status === "Sign Up" && (
                        <motion.div
                            initial={{ y: 10 }}
                            whileInView={{ y: 0 }}
                            className='flex border px-6 py-2 items-center gap-2 rounded-full mt-4  '>
                            <img width={22} src={assets.profile_icon} alt="" />
                            <input
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                className='outline-none text-sm' type="text" placeholder='Full Name' required />
                        </motion.div>
                    )
                }

                <motion.div
                    initial={{ y: 100 }}
                    whileInView={{ y: 0 }}
                    className='flex border px-6 py-2 items-center gap-2 rounded-full mt-5  '>
                    <img src={assets.email_icon} alt="" />
                    <input
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className='outline-none text-sm' type="email" placeholder='Email' required />
                </motion.div>
                <motion.div
                    initial={{ y: 100 }}
                    whileInView={{ y: 0 }}
                    className='flex border px-6 py-2 items-center gap-2 rounded-full mt-4  '>
                    <img src={assets.lock_icon} alt="" />
                    <input
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className='outline-none text-sm' type="password" placeholder='Password' required />
                </motion.div>
                {status === 'Login' ? (
                    <p className=' cursor-pointer text-sm px-2 py-3 ' >Forgot Password ?</p>
                ) :
                    <p className=' cursor-pointer text-sm px-2 py-3 ' >Need Help ?</p>
                }

                <button
                    className='w-full bg-blue-600 text-white py-2 rounded-full  ' >{status === "Login" ? "Login" : "Create Account"}</button>

                {
                    status === "Login" ? (
                        <p className='mt-5 text-center' >Don't have an account? <span className='text-blue-600 cursor-pointer' onClick={() => setStatus("Sign Up")} >Sign Up</span></p>
                    ) : (

                        <p className='mt-5 text-center'  >Already have an account? <span className='text-blue-600 cursor-pointer' onClick={() => setStatus("Login")} >Login</span></p>
                    )
                }




                <img onClick={() => setDisplayForm(false)} src={assets.cross_icon} className='absolute top-5 right-5 cursor-pointer hover:scale-150 transition-all duration-300 ' alt="" />

            </motion.form>
        </div>
    )
}

export default Login