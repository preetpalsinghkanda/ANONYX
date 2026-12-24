import React, { useEffect, useState } from "react";
import Bar from "./Bar";
import ChatSection from "./ChatSection";
import ChatBox from "./ChatBox";
import socket from "../src/lib/socket";
import AddAccept from "./AddAccept";
import api from "../src/lib/api"
import toast from "react-hot-toast"
import Admin from "./Admin";
import Setting from "./Setting"


const Dashboard = () => {
  useEffect(() => {
    const joinPublic = () => {
      socket.emit("join_public");
      // console.log("Joined Public Chat Group!");
    };

    socket.on("connect", joinPublic);
    if (!socket.connected) {
      socket.connect();
    } else {
      joinPublic();
    }

    return () => {
      socket.off("connect", joinPublic);
    };
  }, []);

  const [note, setNote] = useState("");
  const [activeChat, setActiveChat] = useState(null)
  const [my, setmy] = useState(null)
  const [fav, setFav] = useState([])

  const [bar, setBar] = useState("msg")



  useEffect(() => {

    api.get("/request/me").then((x) => {
      setmy(x.data.user)
      setFav((x.data.user.fav || []).map(String))
    })

      .catch((err) => { toast.error(err.response.data.msg) })
  }, [])

  const toggleFav = async (chatId) => {
    try {
      const response = await api.put(`/request/fav/${chatId}`);
      setFav((response.data.fav || []).map(String))

      toast.success(fav.includes(String(chatId)) ? "Removed" : "Added")

    } catch (x) {
      toast.error(x.response?.data.msg)
    }
  }


  const deleteChat = async (chatId) => {
    try {

      // if()
      await api.delete(`/request/chat/${chatId}`)

    

      setFav((p) => p.filter((id) => String(id) !== String(chatId))
      )
      if (String(activeChat?._id) === String(chatId)) {
        setActiveChat(null)
      }

      window.dispatchEvent(new Event("chats_updated"))

      toast.success("Chat Deleted!")

    } catch (err) {
      toast.error(err.response.data.msg)
      // console.log(err.response.data)
    }
  }

  return (
    <div className="flex relative items-center justify-center h-screen p-5">
      <div className="flex items-stretch bg-[#EFF5F5] px-8 py-8 h-full rounded-2xl max-w-7xl max-h-[662px] overflow-hidden  w-full  mx-auto ">
        <Bar bar={bar} setBar={setBar} role={my?.role} />

        {bar === "msg" && (<div className="flex flex-1 min-w-0 w-full">
          <ChatBox activeChat={activeChat} setActiveChat={setActiveChat} me={my} favs={fav} />
          <ChatSection activeChat={activeChat} deleteChat={deleteChat} favs={fav} toggleFav={toggleFav} />
          <div className="h-full min-h-0 flex flex-col flex-1">
            <AddAccept setNote={setNote} />
          </div> </div>)
        }
        {bar === "setting" && <Setting />}
        {bar === "admin" && <Admin />}
      </div>

      {note && (
        <div className="absolute inset-0 bg-black/70 z-200">
          <div>
            <div className="flex items-center justify-center gap-2 flex-col  h-screen ">
              <div className="bg-white min-w-100 min-h-50 max-h-100 max-w-xl px-4 py-4 border  overflow-hidden rounded-2xl gap-2 overflow-y-auto">
                <span className="px-6 rounded-xl py-2 font-bold tracking-wider font-fira text-center ">Request Note</span>
                <p className="bg-[#EFF5F5] rounded-xl text-justify  py-2 px-3 my-2">
                  {note}
                </p>
              </div>
              <button
                onClick={() => setNote("")}
                className="border px-6 text-md rounded-md bg-white cursor-pointer py-1 font-[500] tracking-[1px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
