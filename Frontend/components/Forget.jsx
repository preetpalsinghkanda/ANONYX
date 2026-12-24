import React from 'react'
import { useNavigate } from 'react-router-dom'

const Forget = () => {

    const navigate = useNavigate()

    return (
        <div className='font-fira flex justify-center items-center my-20 flex-col gap-10'>
            <h3 className='text-2xl'>Forgot <span className='text-[#EB4338] font-bold tracking-wider'>CODE</span> or <span className='text-[#EB4338] font-bold tracking-wider'>PIN</span>?</h3>

            <p className=''>mail me at <i className='bg-[#EFF5F5] px-3 py-1 rounded-sm'>"preetpalsinghkanda@gmail.com"
            </i> </p>

            <div className='flex gap-8'> <a href='mailto:preetpalsinghkanda@gmail.com' className='border  px-6 py-2 cursor-pointer rounded-md bg-[#030303] text-white'>Mail me</a><button onClick={() => navigate("/login")} className='border  px-6 py-2 rounded-md bg-[#030303] text-white cursor-pointer' >Login Now</button></div>
        </div>
    )
}

export default Forget