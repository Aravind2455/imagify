import React from 'react'
import { assets } from '../assets/imagify-assets/assets/assets'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const Footer = () => {

    const navigate = useNavigate();

    return (
        <div className='flex items-center justify-between gap-4 py-3 mt-20 '>
            <img src={assets.logo} alt="" />
            <p className='flex-1  border-l border-gray=400 pl-4  text-sm text-gray-500 max-sm:hidden ' >Copyright @imagify.com | All rights reserved</p>
            <div className='flex gap-2.5  '>

                <Link target="_blank" to={'https://x.com/?lang=en-in'} ><img className='cursor-pointer hover:scale-110 transition-all duration-300 ' src={assets.twitter_icon} width={35} alt="" /></Link>
                <Link target="_blank" to={'https://www.facebook.com/'} ><img className='cursor-pointer hover:scale-110 transition-all duration-300 ' src={assets.facebook_icon} width={35} alt="" /></Link>
                <Link target="_blank" to={'https://www.instagram.com/aravind.visuals/'} ><img className='cursor-pointer hover:scale-110 transition-all duration-300 ' src={assets.instagram_icon} width={35} alt="" /></Link>
            </div>
        </div>
    )
}

export default Footer