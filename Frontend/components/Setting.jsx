import React, { useState } from 'react'
import img from "../src/data/images"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera } from "@fortawesome/free-solid-svg-icons"

const Setting = () => {

  const [profilePic , setProfilePic] =  useState() 
  const [selectPic , setSelectPic] = useState(null)

  const handlePic =(x)=>{

    const img = x.target.files[0]
    if(img){
      setSelectPic(img)
      setProfilePic(URL.createObjectURL(img))  
    }
  }

  return (
    <div className=' w-full relative flex items-center flex-col justify-center'>
      <h5 className='absolute top-1 left-1/2 -translate-x-1/2 -translate-y-1/18 text-3xl font-fira font-extrabold '>Profile</h5>
      <div className='border-2 border-black/20 gap-5 flex flex-col px-6 py-6 rounded-2xl bg-[#4971751a] items-center justify-center'>
        <div className=' cursor-pointer relative h-32 w-32 rounded-full overflow-hidden'>
          <img className='w-full h-full object-cover' src={profilePic} alt="" />
          <FontAwesomeIcon className='absolute top-[42%] left-[37%] text-white text-2xl' icon={faCamera} />
          <input type="file" accept='image/' className="" hidden onChange={handlePic} />
        </div>

        <div className='font-fira flex flex-col gap-4'>
          <div className='flex '>
            <label className='text-lg' htmlFor="">Real Name -</label>
            <p className='px-4 tracking-wider text-xl font-bold'>David Jones</p>
            </div>
          <div className='flex '>
            <label className='text-lg' htmlFor="">Anonyx Name -</label>
            <p className='px-4 tracking-wider text-xl font-bold'>David Jones</p>
            </div>
          <div className='flex '>
            <label className='text-lg' htmlFor="">Login Code -</label>
            <p className='px-4 tracking-wider text-xl font-bold'>BEUDHX</p>
            
            </div>
          <div className='flex '>
            <label className='text-lg' htmlFor="">Login PIN -</label>
            <p className='px-4 tracking-wider text-xl font-bold'>8798</p>
            
            </div>
          
        
        </div>
      </div>
    </div>
  )
}

export default Setting