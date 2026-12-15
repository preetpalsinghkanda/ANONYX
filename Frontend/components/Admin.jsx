import React from 'react'

const Admin = () => {
    return (
        <div className="border w-full px-5">
            <h3 className="font-fira text-3xl font-extrabold text-center">Admin Panel</h3>

            <div className="w-full flex">
                <div className="border gap-3 w-80 flex flex-col font-fira py-4">
                    <div className="w-full flex flex-col gap-3 "><input className="px-2 bg-white rounded-lg py-2  outline-0 border-black/20 border-2" placeholder="User Full Name" type="text" />
                        <input className="px-2 bg-white rounded-lg py-2  outline-0 border-black/20 border-2" placeholder="Anonymous Name" type="text" />
                        <input className="px-2 bg-white rounded-lg py-2  outline-0 border-black/20 border-2" placeholder="Email" type="text" />
                        <textarea className="outline-0 border-2 rounded-lg resize-none bg-white border-black/20 py-2 px-2" placeholder="Description" name="" id=""></textarea>
                        <button className="cursor-pointer py-3 rounded-lg bg-[#497175] text-white">Generate Credentials</button></div>
                    <div className="flex bg-[#49717529] px-3 py-3 gap-2 rounded-lg border border-black/30 flex-col">
                        <div className="flex items-center"><label htmlFor="">User Code -</label><p className="px-2 text-2xl font-bold tracking-[2px]">MKBDF</p></div>
                        <div className="flex items-center"><label htmlFor="">User Pin -</label><p className="px-2 text-2xl font-bold tracking-[2px]">9999</p></div>
                        
                    </div>

                </div>
                <div className="flex-1"></div>
            </div>

        </div>
    )
}

export default Admin