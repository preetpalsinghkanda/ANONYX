import React, { useEffect, useState } from 'react'
import toast from "react-hot-toast"
import api from "../src/lib/api"
import UserChat from "../components/UserChat"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faTrash } from "@fortawesome/free-solid-svg-icons"

const Admin = () => {

    const [inputs, setInputs] = useState({ realName: "", anonyxName: "", email: "", description: "" })
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [info, setInfo] = useState(null)

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const allUsers = async () => {
        try {
            const userss = await api.get("/api/admin/users")
            setUsers(userss.data.users)

        } catch (err) {
            toast.error(err.response.data.message || "failed to show")
        }
    }

    // const 
    useEffect(() => {
        allUsers()
    }, [])

    const createUser = async (x) => {
        x.preventDefault()

        if (!inputs.realName.trim() || !inputs.anonyxName.trim() || !inputs.email.trim() || !inputs.description.trim()) {
            return toast.error("Please fill all inputs")
        }

        if(!emailRegex.test(inputs.email.trim())){
            return toast.error("Enter valid email")
        }

        try {
            setLoading(true)

            const create = await api.post("/api/admin/create", inputs)
            setInfo(create.data.userInfo)

            toast.success("User created!")

            setInputs({
                realName: "",
                anonyxName: "",
                email: "",
                description: "",
            })
            allUsers()


        } catch (err) {
            toast.error("user create failed")
        } finally {
            setLoading(false)
        }
    }

    const handleInputs = async (x) => {
        const { name, value } = x.target

        setInputs((pre) => ({
            ...pre,
            [name]: value  //input 
        }))
    }

    const deleteUser = async (id) => {
        try {

            await api.delete(`/api/admin/user/${id}`)
            setUsers((x) => x.filter((user) => user._id !== id))

            toast.success("Deleted!")


        } catch (err) {
            toast.error("Delete fail!")
        }
    }




    return (
        <div className=" w-full  px-5">
            <h3 className="font-fira text-3xl font-extrabold text-center">Admin Panel</h3>

            <div className="w-full  flex">
                <div className=" gap-3 my-10 items-center  flex-1/2  h-full  flex flex-col font-fira py-4">
                    <div className="w-
                     w-80  flex flex-col gap-3 ">
                        <form onSubmit={createUser} className="w-full  flex flex-col gap-3 " action="">
                            <input name="realName" onChange={handleInputs} value={inputs.realName} className="px-2 bg-white rounded-lg py-2 w-full  outline-0 border-black/20 border-2" placeholder="User Full Name" type="text" />
                            <input name="anonyxName" onChange={handleInputs} value={inputs.anonyxName} className="px-2 bg-white rounded-lg py-2 w-full outline-0 border-black/20 border-2" placeholder="Anonymous Name" type="text" />
                            <input name="email" onChange={handleInputs} value={inputs.email} className="px-2 w-full bg-white rounded-lg py-2  outline-0 border-black/20 border-2" placeholder="Email" type="text" />
                            <textarea name="description" onChange={handleInputs} value={inputs.description} className="outline-0 border-2 rounded-lg w-full resize-none bg-white border-black/20 py-2 px-2" placeholder="Description" id=""></textarea>
                            <button className="cursor-pointer py-3 rounded-lg w-full bg-[#497175] text-white">Generate Credentials</button>
                        </form>

                    </div>

                    {/* credentials  */}

                    {info && (
                        <div className="flex bg-[#49717529] px-3 py-3 gap-2 rounded-lg border border-black/30 flex-col">
                            <h6 className="font-">User Credentials</h6>
                            <div className="flex items-center"><label htmlFor="">User Code -</label><p className="px-2 text-2xl font-bold tracking-[2px]">{info.secretCode}</p></div>
                            <div className="flex items-center"><label htmlFor="">User Pin -</label><p className="px-2 text-2xl font-bold tracking-[2px]">{info.secretPin}</p></div>

                        </div>
                    )}
                </div>

                {/* users  */}
                <div className=" h-[72vh] overflow-y-auto font-fira px-30 flex-1/2 rounded-2xl">
                    <div className="flex  items-center gap-2 justify-end">
                        <h5>All Users</h5><span className="text-red-600 font-extrabold text-2xl">{users.length}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        {users.map((user) => (
                            <div className=" px-6 rounded-2xl border-2 relative flex border-black/15">
                                <div>
                                    <UserChat pic={user.pic} name={user.anonyxName} />
                                    <div className="flex text-center font-bold flex-col">{user.realName} - {user.email}

                                    </div>

                                </div>
                                <button onClick={() => deleteUser(user._id)} className=" rotate-90 h-fit absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-red-600">
                                    Delete <FontAwesomeIcon icon={faTrash} className="text-sm" fade />
                                </button>

                            </div>

                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Admin