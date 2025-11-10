import React, { useContext, useState } from 'react'
import { assets } from '../assets/imagify-assets/assets/assets'
import { motion } from 'motion/react'
import { AppContext } from '../context/AppContext'

const Result = () => {

  const [image, setImage] = useState(assets.sample_img_1)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [prompt, setPrompt] = useState('')
  const {generateImage} = useContext(AppContext)
  const submitHandller = async (e) =>{
    e.preventDefault();
    setLoading(true);

    if(prompt){
      const image = await generateImage(prompt)
      if(image){
        setIsImageLoaded(true)
        setImage(image)
      }
    }
    setLoading(false);
    setPrompt("");
  }

  return (
    <motion.form 
    initial={{opacity : 0 , y:200}}
    whileInView={{opacity:1 , y:0}}
    transition={{duration:1 , delay:0.3}}
    onSubmit={submitHandller} className='flex flex-col min-h-[90vh] justify-center items-center ' action="">
      <div>
        <div className='relative' >
          <img src={image} className='max-w-sm rounded' alt="" />
          <span className={`absolute bottom-0 left-0 h-2 bg-blue-500 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'}`} />
        </div>
        <p className={!loading ? `hidden` : ''} >Loading...</p>
      </div>
      {!isImageLoaded &&
        (<div className='flex w-full max-w-xl bg-transparent-500 border text-black text-sm p-1 mt-10 rounded-full  ' >
          <input onChange={(e) => setPrompt(e.target.value)} value={prompt} type="text" className='placeHolderColor flex-1 bg-transparent outline-none ml-8 max-sm:w-20' placeholder='Describe what you want to generate' />
          <button className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full text-white ' type='submit' > Generate </button>
        </div>)
      }


      {isImageLoaded &&
        (<div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full ' >
          <p className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer' onClick={() => setIsImageLoaded(false)} >Generate Another</p>
          <a className='bg-blue-600 px-10 cursor-pointer py-3 rounded-full  ' href={image} download >Download</a>
        </div>)
      }
    </motion.form>
  )
}

export default Result