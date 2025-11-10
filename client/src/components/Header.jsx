import React, { useContext } from 'react'
import { animate, delay, motion } from "motion/react"
import { assets } from '../assets/imagify-assets/assets/assets'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
const Header = () => {

    const {user , setDisplayForm } = useContext(AppContext)
    const navigate = useNavigate();
    const onClickHandller = ()=>{
        if(user){
            navigate('/result')
        }else{
            setDisplayForm(true)
        }   

    }


    return (

        <motion.div className='flex flex-col justify-center items-center text-center my-20'
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
        >
            <motion.div className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500 '
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 2 }}

            >
                <p >Best text to Image generator</p>
                <img src={assets.star_icon} alt="" />
            </motion.div>
            <motion.h1 className='text-4xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-10 text-center '
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 2 }}

            >Turn text to <br></br>  <motion.span className='text-blue-600'
            >Image,</motion.span> in seconds</motion.h1>
            <motion.p className='text-center max-w-xl mx-auto mt-5'

                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 2 }}

            >Unleash your creativity with AI , Turn your imagination into visual art in seconds - just type , and watch the magic happen .</motion.p>
            <motion.button onClick={onClickHandller} className='sm:text-lg text-white bg-black w-auto mt-8 py-3 cursor-pointer  px-12 flex items-center gap-2 rounded-full'

                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}

            >Generate Images <img className='h-6' src={assets.star_group} alt="" /></motion.button>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2, delay: 0.5 }}
                className='flex  flex-wrap justify-center mt-16 gap-3 ' >
                {
                    Array(6).fill('').map((item, index) => {
                        return (
                            <motion.img key={index}
                                initial={{ opacity: 0 }}
                                whileHover={{ rotate: 10 }}
                                animate={{ opacity: 1 }}
                                transition={{ opacity: { delay: 0.1 * (index + 10) }, }}
                                className=' w-30 rounded hover:scale-105 transition-all duration-300 cursor-pointer sm:max-w-25' src={index % 2 === 0 ? assets.sample_img_1 : assets.sample_img_2} />
                        )
                    })
                }
            </motion.div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className='text-neutral-600 mx-auto my-5 ' >Generated Images from Imagify !</motion.p>


        </motion.div>
    )
}

export default Header