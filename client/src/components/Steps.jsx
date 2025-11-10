import React from 'react'
import { stepsData } from '../assets/imagify-assets/assets/assets'
import { motion } from "motion/react"


const Steps = () => {
    return (
        <motion.div
            initial={{ opacity: 0.2, y: 400 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{once:true}}
            className='flex flex-col items-center justify-center my-32   ' >
            <motion.h1 
            initial={{opacity:0 , y:100}}
            animate={{opacity:1 , y:0}}
            transition={{delay:0.2 , duration:1}}
            className='text-3xl sm:text-4xl font-semibold mb-2' >How it works?</motion.h1>
            
            <motion.p
            initial={{opacity:0 , y:100}}
            animate={{opacity:1 , y:0}}
            transition={{delay:0.2 , duration:1}}
            className='text-lg text-gray-600 mb-8 ' >Transform words into Stunning images</motion.p>

            <motion.div 
            initial={{opacity:0 , y:100}}
            animate={{opacity:1 , y:0}}
            transition={{delay:0.4 , duration:1}}
            className='space-y-4 w-full max-w-3xl text-sm ' >
                {
                    stepsData.map((item, index) => {
                        return (<motion.div
                        initial={{opacity:0}}
                        animate={{opacity:1}}
                        transition={{delay:0.1 * (index+10)}}
                        className='flex items-center gap-4 p-5 px-8 bg-white/20 shadow-md hover:shadow-xl rounded-lg border  cursor-pointer hover:scale-[1.02] transition-all duration-300 ' key={index} >
                            <motion.img 
                            whileHover={{rotate:270}}
                            transition={{duration:0.25}}
                            width={40} src={item.icon} alt="" />
                            <div>
                                <h2 className='text-xl font-medium' >{item.title}</h2>
                                <p className='text-gray-500' >{item.description}</p>
                            </div>
                        </motion.div>)
                    })
                }
            </motion.div>
        </motion.div>
    )
}

export default Steps