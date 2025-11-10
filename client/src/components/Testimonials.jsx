import React from 'react'
import { assets, testimonialsData } from '../assets/imagify-assets/assets/assets'
import { motion, scale } from 'motion/react'

const Testimonials = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 200 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            viewport={{ once: true }}

        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className='flex flex-col items-center justify-center my-20 py-12 '>
                <h1 className='text-3xl sm:text-4xl font-semibold mb-2' >Customer Testimonials</h1>
                <p className='text-gray-500 mb-12' >What our users are saying?</p>

                <div className='flex flex-wrap gap-6'>
                    {
                        testimonialsData.map((item, index) => {
                            return (
                                <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.1 * (index+1) ,  duration: 0.5 }}
                                    viewport={{once:true}}
                                    className='bg-white/20 hover:bg-white/50  p-12 rounded-lg shadow-md hover:shadow-xl order w-80 m-auto cursor-pointer  hover:scale-[1.02] transition-all duration-300 ' key={index} >
                                    <div className='flex flex-col items-center'>
                                        <img src={item.image} className='rounded-full w-14 ' alt="" />
                                        <h2 className='text-xl font-semibold mt-3' >{item.name}</h2>
                                        <p className='text-sm text-gray-500 mb-4 ' >{item.role}</p>
                                        <div className='flex mb-4' >
                                            {Array(item.stars).fill('').map((item, index) => {
                                                return <img key={index} src={assets.rating_star} alt="" />
                                            })}
                                        </div>
                                        <p className='text-center text-sm text-gray-500' >{item.text}</p>
                                    </div>
                                </motion.div>
                            )
                        })
                    }
                </div>

            </motion.div>
        </motion.div>
    )
}

export default Testimonials