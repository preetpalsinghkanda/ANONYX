import React, { act, useEffect, useRef, useState } from "react";
import UserChat from "./UserChat";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faXmark,
  faCheck,
  faPlus,
  faL,
} from "@fortawesome/free-solid-svg-icons";
import img from "../src/data/images";
import api from "../src/lib/api"
import socket from "../src/lib/socket"
import toast from "react-hot-toast"

const AddAccept = ({ setNote }) => {
  const [option, setOption] = useState("add");
  const [requests, setRequests] = useState([])
  const [noteShow, setNoteShow] = useState(false)
  const [err, setErr] = useState("")

  const [result, setResult] = useState(null)

  const [code, setCode] = useState("")
  const [noteText, setNoteText] = useState("")

  const sendRef = useRef(false)
  const [isSend, setIsSend] = useState(false)

  const requestRef = useRef(null)

  useEffect(() => {

    let active = true

    const toastId = "loading-requests"

    if (!requestRef.current) {
      toast.loading("Loading requests", {
        id: toastId
      })

      requestRef.current = api.get("/request/incoming")
    }

    requestRef.current
      .then((x) => {
        if (!active) {
          return
        }

        setRequests(x.data.requests.filter((y) => y.from))

        toast.success("Requests!", {
          id: toastId
        })

      })
      .catch((err) => {
        if (!active) return

        toast.error(
          err.response.data.msg, { id: toastId }
        )
      })

    // toast.promise(
    //   ,
    //   {
    //     loading: "Loading requests ;)...",
    //     success: (x) => {
    //       setRequests(x.data.requests.filter((x) => x.from))
    //     },
    //     error: (err) => err.response.data.msg
    //   }

    // )
    // .then()
    // .catch((err) => toast.error(err.response.data.msg))


    const handleNewRequest = (x) => {
      setRequests((y) => [x, ...y])
      toast("new request!")
    }

    socket.on("new_request", handleNewRequest)


    return () => {
      active = false
      socket.off("new_request", handleNewRequest)
    }
  }, [])



  const handleSearchRequest = async () => {

    setResult(null)
    setRequests([])
    setNoteShow(false)
    setErr("")

    if (!code.trim()) return toast.error("enter code please!")

    try {
      const response = await api.get(`/request/search/${code.trim()}`)
      setResult(response.data.user)
      toast.success("User Found :>")

    } catch (err) {
      toast.error(err.response.data.msg)

    }
  }

  const handleSendRequest = async () => {

    if (sendRef.current) return
    sendRef.current = true
    setNoteShow(false)
    setIsSend(true)
    try {

      const response = await api.post("/request/send", {
        toId: result._id,
        note: noteText,
      })

      toast.success("Request sent!")

      setErr(response.data.msg)
      setNoteText("")
      setCode("")
      setResult(null)


    } catch (err) {
      toast.error(err.response.data.msg)
    } finally {
      sendRef.current = false,
        setIsSend(false)
    }
  }

  const handleRespondRequest = async (id, action) => {
    try {

      await toast.promise(

        api.put(`/request/${id}`, { action }),
        {
          loading:
            action === "accept" ? "Accepting Request..." : "Rejecting Request...",
          success:
            action === "accept" ? "Request Accepted :)" : "Request rejected :(",

          error: (err) => err.response.data.msg
        }

      )

      if (action === "accept") {
        window.dispatchEvent(new Event("chats_updated"))
      }

      setRequests((x) => x.filter((y) => y._id !== id))

      // if (action === "accept") {
      //   toast.success("Request Accepted:)")
      // } else {
      //   toast.success("Request Rejected:(")
      // }

    } catch (err) {
      // toast.error(err.response.data.msg)
    }
  }


  return (
    <div className=" pl-5 flex w-full  flex-1 flex-col h-full min-h-0    ">
      <div className="font-fira  mb-4 font-[500] bg-white  rounded-xl py-3  shrink-0  flex justify-evenly">
        <span
          onClick={() => setOption("add")}
          className={`${option === "add" ? "bg-[#EFF5F5]" : ""} duration-300 transition-all cursor-pointer rounded-lg py-1 whitespace-nowrap px-5`}
        >
          Add Chat
        </span>
        <span
          onClick={() => setOption("req")}
          className={` ${option === "req" ? "bg-[#EFF5F5]" : ""} py-1 px-5 rounded-lg  whitespace-nowrap  duration-300 transition-all cursor-pointer`}
        >
          Request <span className="text-red-500">{requests.length > 0 && requests.length}</span>
        </span>
      </div>

      {option === "req" ? (
        <div className="overflow-y-auto flex gap-2 flex-col  min-h-0 flex-1 min-w-0">
          {/* <UserChat /> */}
          {requests.length === 0 && (<p className=" flex items-center justify-center py-2">No requests found :(</p>)}

          {requests.map((x) => (

            <div className="flex bg-[#D6E3E6] rounded-2xl justify-between  py-3 px-4">
              <div className="flex gap-3">
                <div className="  rounded-full h-13 w-13 overflow-hidden ">
                  <img
                    className="overflow-hidden object-cover w-full h-full"
                    src={x.from.pic}
                    alt=""
                  />
                </div>
                <div className="flex flex-col justify-center  gap-1">
                  <span className="font-fira">{x.from?.anonyxName}</span>
                  <p onClick={() => setNote(x.note)} className="text-xs text-[#0000008d] font-bold cursor-pointer  flex items-center">
                    View Note
                  </p>
                </div>
              </div>
              <div className="gap-1 flex flex-col">
                <div onClick={() => handleRespondRequest(x._id, "accept")} className="border  cursor-pointer bg-[#008000af] py-1 text-white flex items-center justify-center rounded-full px-3 ">
                  <FontAwesomeIcon icon={faCheck} />
                </div>
                <div onClick={() => handleRespondRequest(x._id, "reject")} className=" bg-[#ff0000bd] text-white flex items-center justify-center cursor-pointer rounded-full px-3 py-1">
                  <FontAwesomeIcon icon={faXmark} />
                </div>
              </div>
            </div>
          ))}

        </div>
      ) : (
        <div className="flex flex-col gap-3 min-h-0 flex-1 items-center justify-center">
          <div className="flex gap-6 items-center justify-center border-2 border-white rounded-xl py-2 px-6 w-fit">
            <input
              onChange={(x) => setCode(x.target.value)}
              value={code}
              maxLength={5}
              placeholder="-----"
              className="tracking-[9px] flex placeholder:text-black/30 items-center justify-center font-extrabold text-2xl w-42 outline-none uppercase  font-fira "
              type="text"
            />
            <span className="cursor-pointer  text-[#497175]  text-2xl">
              <FontAwesomeIcon onClick={handleSearchRequest} className="" icon={faMagnifyingGlass} />
            </span>
          </div>

          {err && <p className="text-sm font-fira text-black/60">{err}</p>}

          <div className=" w-full min-h-0  flex-1 rounded-2xl">

            {result && (
              <div className="flex  bg-[#D6E3E6] rounded-2xl justify-between  py-3 px-4">
                <div className="flex gap-3">
                  <div className="  rounded-full h-13 w-13 overflow-hidden ">
                    <img
                      className="overflow-hidden object-cover w-full h-full"
                      src={result.pic}
                      alt=""
                    />
                  </div>
                  <div className="flex flex-col justify-center  gap-1">
                    <span className="font-fira">{result.anonyxName}</span>
                    <p className="text-xs tracking-[2px] text-[#0000008d] font-bold cursor-pointer  flex items-center">
                      {result.secretCode}
                    </p>
                  </div>
                </div>
                <div onClick={() => setNoteShow(!noteShow)} className="gap-1 text-[#335d61] cursor-pointer items-center justify-center text-xl rounded-full px-4 flex flex-col">
                  <FontAwesomeIcon icon={faPlus} />
                </div>
              </div>
            )}
            {noteShow &&
              (<div className="flex my-4 flex-col gap-3">

                <textarea onChange={(x) => setNoteText(x.target.value)} placeholder="write a note (It's optional)" className="rounded-xl resize-none outline-none  bg-white text-black px-2 py-1 text-sm tracking-[px] font-fira h-40" name="" id="" value={noteText}></textarea>

                <button disabled={isSend} onClick={handleSendRequest} className="rounded-2xl cursor-pointer py-2 font-fira border bg-[#335d61] text-white">Send Request</button>


              </div>)}


          </div>
        </div>
      )}
    </div>
  );
};

export default AddAccept;
