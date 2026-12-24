import React, { useEffect, useRef, useState } from 'react'
import img from "../src/data/images"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons"
import { toast } from 'react-hot-toast';
import api from "../src/lib/api"

const Setting = () => {

  const [profilePic, setProfilePic] = useState()
  const [selectPic, setSelectPic] = useState(null)

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const [showPin, setShowPin] = useState(false)

  const imgRef = useRef(null)

  //find user(me)
  useEffect(() => {

    const user = async () => {
      try {

        const u = await api.get("/request/me")

        setUser(u.data.user)
        setProfilePic(u.data.user.pic)


      } catch (err) {
        console.log(err.response.data.msg)
      }
    }
    user()
  }, [])


  const handlePic = (x) => {

    const img = x.target.files[0]
    if (img) {
      setSelectPic(img)
      setProfilePic(URL.createObjectURL(img))
    }
  }

  const handlePicUpload = async () => {

    if (!selectPic) return

    const picToast = toast.loading("uploading...")

    try {
      setLoading(true)

      const data = new FormData()
      data.append("pic", selectPic)

      const r = await api.put("/api/profilePic", data)
      setUser(r.data.user)

      setProfilePic(r.data.user.pic)
      setSelectPic(null)

      toast.success("pic updated!", { id: picToast })

    } catch (err) {
      toast.error(err.response.data.msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className=' w-full relative flex items-center flex-col justify-center'>
      <h5 className='absolute top-1 left-1/2 -translate-x-1/2 -translate-y-1/18 text-3xl font-fira font-extrabold '>Profile</h5>
      <div className='border-2 min-w-100 border-black/20 gap-5 flex flex-col px-6 py-6 rounded-2xl bg-[#4971751a] items-center justify-center'>
        <div onClick={() => imgRef.current.click()} className=' cursor-pointer relative h-32 w-32 rounded-full overflow-hidden'>
          <img className='w-full h-full object-cover' src={profilePic || null} alt="" />
          <FontAwesomeIcon className='absolute top-[42%] left-[37%] text-white text-2xl' icon={faCamera} />
          <input ref={imgRef} type="file" accept='image/*' className="" hidden onChange={handlePic} />
        </div>
        {profilePic && <button onClick={handlePicUpload} className='cursor-pointer bg-[#497175] py-1 text-white px-6 rounded-full font-fira tracking-wider'>Save</button>}


        <div className='font-fira flex flex-col gap-4'>
          <div className='flex '>
            <label className='text-lg' htmlFor="">Real Name -</label>
            <p className='px-4 tracking-wider text-xl font-bold'>{user?.realName}</p>
          </div>
          <div className='flex '>
            <label className='text-lg' htmlFor="">Anonyx Name -</label>
            <p className='px-4 tracking-wider text-xl font-bold'>{user?.anonyxName}</p>
          </div>
          <div className='flex '>
            <label className='text-lg' htmlFor="">Login Code -</label>
            <p className='px-4 tracking-wider text-xl font-bold'>{user?.secretCode}</p>

          </div>
          <div className='flex '>
            <label className='text-lg whitespace-nowrap' htmlFor="">Login PIN -</label>
            <p className='px-4 flex justify-between  w-full tracking-wider text-xl font-bold'>{showPin ? user?.secretPin : "****"} <span onClick={() => setShowPin(!showPin)} className='cursor-pointer'><FontAwesomeIcon icon={showPin ? faEye : faEyeSlash} /></span></p>

          </div>


        </div>
      </div>
    </div>
  )
}

export default Setting