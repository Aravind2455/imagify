import React, { useContext } from 'react'
import { assets } from '../assets/imagify-assets/assets/assets'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
const TryNow = () => {

  const navigate = useNavigate();
  const {user ,setDisplayForm } = useContext(AppContext)
  const onClickHandller = ()=>{
    if(user){
      navigate('/result')
    }else{
      setDisplayForm(true)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 200 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className='pb-16 text-center '>
      <h1 className='text-2xl md:text-3xl lg:text-4xl text-neutral-800 py-6 md:py-16 font-semibold mt-4 ' >See the magic , Try now !</h1>
      <button className=' cursor-pointer inline-flex items-center  bg-black rounded-full m-auto  hover:bg-gray-800 hover:scale-105 transition-all duration-300 text-white px-12 gap-2  py-3 ' onClick={onClickHandller} >Generate now <img className='h-6' src={assets.star_group} alt="" /></button>
    </motion.div>
  )
}

export default TryNow