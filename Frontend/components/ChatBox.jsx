import React, { useEffect, useState } from "react";
import img from "../src/data/images";
// import 
import UserChat from "./UserChat"
import socket from "../src/lib/socket"
import api from "../src/lib/api"
import { faV } from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast"

const PUBLIC_CHAT = { _id: "public", pic : "https://i.pinimg.com/1200x/ca/1b/29/ca1b2912c489f7aca87606f025498689.jpg",name : "Movie Chat" }

const ChatBox = ({ activeChat, setActiveChat, me, favs }) => {


  const [optionChat, setOptionChat] = useState("all");

  const [chats, setChats] = useState([])


  const chatRequest = () => {
    api.get("/request/chats").then((x) => setChats(x.data.chats)).catch((err) => toast.error(err.message))
  }

  useEffect(() => {

    // socket 
    const refresh = () => {
      chatRequest()
    }


    chatRequest()

    //get accepted !
    window.addEventListener("chats_updated", refresh)

    socket.on("request_accepted", refresh)
    socket.on("connect", chatRequest)


    return () => {
      window.removeEventListener("chats_updated", refresh)
      socket.off("request_accepted", chatRequest)

      socket.off("connect", chatRequest)

    }
  }, [])


  const chatChange = (chat) => {
    setActiveChat(activeChat?._id === chat._id ? null : chat)
  }

  const favChats = chats.filter((chat)=>(favs || []).includes(String(chat._id)))

  return (
    <div className=" flex-col  pl-3 min-w-90 flex item-center ">
      <div className="flex py-6 flex-col gap-2 items-center">
        <div className="rounded-full overflow-hidden   h-25 w-25">
          <img className="h-full w-full object-cover" src={me?.pic} alt="" />
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[24px] font-fira font-bold">{me?.anonyxName}</span>
          <span className="text-[16px] font-bold tracking-[5px] font-fira text-black/50  px-3 rounded-md bg-white">
            {me?.secretCode}
          </span>
        </div>
      </div>

      <div className="outline mx-6 outline-[#00000018]"></div>

      <div className="my-3 px-6 gap-3 flex flex-col">
        <h4 className="font-fira tracking-[0.8px] font-medium text-black/80">
          Favourite
        </h4>

        <div className="flex gap-5 w-full ">

          {chats.filter((chat) =>
            favs.includes(String(chat._id)))
            .map((chat) => (
              <div key={chat._id} onClick={() => chatChange(chat)} className="flex flex-col justify-center items-center">
                <div className={`h-13 w-13 rounded-full overflow-hidden ${activeChat?._id === chat._id ? "outline-1 outline-[#ff5e00]" : ""}  `}>
                  <img className="object-cover h-full w-full " src={chat?.user?.pic} />
                </div>
                <span className="text-[14px] font-[500]">{chat.user?.anonyxName || "Deleted"}</span>
              </div>

            ))}

          {
            favChats.length === 0  && (
              <p className="text-center font-fira  w-full">No favourites</p>
            )
          }

        </div>
      </div>

      <div className="outline mx-6 outline-[#00000018]"></div>

      <div className="mt-3 px-6">
        <h4 className="font-fira text-black/80 font-medium tracking-[0.8px]">
          Chats
        </h4>
      </div>

      <div className="flex mt-3 px-6  font-[400] text-[14px] font-fira">
        <span
          onClick={() => setOptionChat("all")}
          className={`${optionChat === "all" ? "border-b-2 text-black" : "border-none text-black/55"} cursor-pointer border-[#ff5e008c]   px-2 mr-2.5`}
        >
          All
        </span>
        <span
          onClick={() => setOptionChat("group")}
          className={`${optionChat === "group" ? "border-b-2 text-black" : "border-none text-black/55"} cursor-pointer  border-[#ff5e008c]  px-2 mr-2.5`}
        >
          Group
        </span>
        <span
          onClick={() => setOptionChat("public")}
          className={`${optionChat === "public" ? " border-b-2 text-black" : "border-none text-black/55"} cursor-pointer border-[#ff5e008c] `}
        >
          Public
        </span>
      </div>


      <div className="flex-col overflow-y-auto flex-1 min-h-0 items-center flex">

        {optionChat === "public" && (

          <UserChat pic={PUBLIC_CHAT.pic} onClick={() => chatChange(PUBLIC_CHAT)} name={PUBLIC_CHAT.name}  active={activeChat?._id === "public"} lastMsg={"14 members"} />
        )}

        {optionChat === "all" && chats.length === 0 && (
          <p className="font-fira  w-full flex items-center justify-center py-6">
            No person here for chat
          </p>
        )}


        {optionChat === "all" && chats.map((x) => (

          <UserChat pic={x?.user?.pic} key={x._id} name={x.user?.anonyxName || "Deleted"} active={activeChat?._id === x._id} onClick={() => chatChange(x)} />
        ))}

        {optionChat === "group" && (
          <p className="font-fira py-5 flex items-center justify-center flex-col ">Working on Group Chats<span>(Coming soon)</span></p>
        )}
      </div>


    </div>
  );
};

export default ChatBox;
