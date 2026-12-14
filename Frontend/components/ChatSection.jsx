import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell as faBellSolid,
  faPaperPlane,
  faFaceGrinWide,
  faCircleExclamation,
  faStar as faStarSolid,
} from "@fortawesome/free-solid-svg-icons";
import {
  faStar as faStarRegular,
  faBell as faBellRegular,
} from "@fortawesome/free-regular-svg-icons";
import EmojiPicker from "emoji-picker-react";
import { useEmojiDataState } from "emoji-picker-react/primitives";
import img from "../src/data/images";
import socket from "../src/lib/socket";

const ChatSection = ({ activeChat, favs = [], toggleFav }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [showEmoji, setShowEmoji] = useState(false);

  const [notification, setNotification] = useState(false);
  // const [fav, setFav] = useState(false);

  const isPublicChat = activeChat?._id === "public"
  const isFav = activeChat ? favs.includes(String(activeChat._id)) : false
  const bottomRef = useRef(null);

  const handleEmoji = (emojiIcon) => {
    setMessage((p) => p + emojiIcon.emoji);
  };

  // sendmsg 
  const handleSendMsg = () => {
    if (!message.trim() || !activeChat) return;

    if (isPublicChat) {

      socket.emit("send_message", {
        message: message,
      });
    } else {
      socket.emit("send_chat_message", {
        chatId: activeChat._id,
        message: message
      })
    }

    setMessage("");
    setShowEmoji(false)
  };

  // useEffect(() => {
  //   const handlePublicMessages = (data) => {
  //     setMessages(data);
  //   };
  //   const handleReceiveMsg = (data) => {
  //     setMessages((p) => [...p, data]);
  //   };
  //   // const joinPublic=()=> socket.emit("join_public")

  //   socket.on("public_messages", handlePublicMessages);
  //   socket.on("receive_message", handleReceiveMsg);
  //   // socket.on("connect", joinPublic);

  //   // if (socket.connected) joinPublic();

  //   return () => {
  //     socket.off("public_messages", handlePublicMessages);
  //     socket.off("receive_message", handleReceiveMsg);
  //     // socket.off("connect" ,joinPublic)
  //   };
  // }, []);

  useEffect(() => {
    setMessages([])

    if (!activeChat) return
    const publ = activeChat._id === "public"

    if (publ) {
      socket.emit("join_public")
    } else {
      socket.emit("load_chat", activeChat._id)
    }

    const publicMsges = (d) => {
      if (publ) setMessages(d)
    }
    const publicMsg = (d) => {
      if (publ) {
        setMessages((p) => [...p, d])

      }
    }

    const chatMsgs = ({ messages, chatId }) => {
      if (!publ && chatId === activeChat._id) {
        setMessages(messages)
      }
    }


    const chatMsg = ({ chatId, message }) => {
      if (!publ && chatId === activeChat._id) {
        setMessages((p) => [...p, message])
      }
    }

    socket.on("receive_chat_message", chatMsg)
    socket.on("chat_messages", chatMsgs)
    socket.on("receive_message", publicMsg)
    socket.on("public_messages", publicMsges)

    return () => {
      socket.off("receive_chat_message", chatMsg)
      socket.off("chat_messages", chatMsgs)
      socket.off("receive_message", publicMsg)
      socket.off("public_messages", publicMsges)

    }

  }, [activeChat])



  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!activeChat) {
    return (
      <div className="flex w-120 rounded-2xl  items-center justify-center bg-white text-black/50 font-fira">
        select to chat
      </div>
    )
  }

  return (
    <div className="flex  overflow-hidden items-center gap-1  w-120  relative flex-col justify-between min-h-0 h-full">
      <div className="bg-white w-full min-h-0 flex-1 overflow-hidden  h-full rounded-2xl flex  flex-col ">
        <div className=" py-3 px-6  rounded-4xl shrink-0">
          <div className="flex   text-2xl font-fira items-center justify-between">
            <div className="font-[500] flex items-center gap-2  ">
              <div className="h-10 w-10 overflow-hidden rounded-full">
                <img className="h-full w-full object-cover" src={img[6].url} />
              </div>
              <span>{isPublicChat ? "Movie Chat" : activeChat.user?.anonyxName}</span>
            </div>
            <div className="text-lg flex gap-2 bg-[#EFF5F5] text-black/50 px-3 py-2 rounded-2xl">
              <FontAwesomeIcon
                onClick={() => setNotification(!notification)}
                className="cursor-pointer"
                icon={notification ? faBellSolid : faBellRegular}
              />
              {!isPublicChat && (<FontAwesomeIcon
                onClick={() => toggleFav?.(activeChat._id)}
                className="cursor-pointer"
                icon={isFav ? faStarSolid : faStarRegular}
              />)}
              <FontAwesomeIcon
                className="cursor-pointer"
                icon={faCircleExclamation}
              />
            </div>
          </div>
        </div>
        <div className="z-20 flex-1 min-h-0 px-4 overflow-x-hidden overflow-y-auto  text-black  flex flex-col gap-2 py-3">
          {messages.map((msg) => {
            const userId = localStorage.getItem("userId");
            const isMe = String(msg.sender?._id) === String(userId);

            return (
              <div
                key={msg._id}
                className={`flex flex-col  ${!isMe ? "items-start self-start" : "items-end self-end"}`}
              >
                {!isMe && isPublicChat && (
                  <p className="text-[12px] px-2 py-1">
                    {msg.sender?.anonyxName || "user"}
                  </p>
                )}
                <p
                  className={`px-4 font-fira py-2 rounded-2xl ${!isMe ? " text-black bg-[#F5F5F5]   rounded-bl-sm" : "text-black bg-[#EFF5F5] rounded-br-sm"} text-sm break-words`}
                >
                  {msg.message}
                </p>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {showEmoji && (
          <div className="absolute z-40 bottom-16 right-16 ">
            <EmojiPicker
              theme=""
              previewConfig={{ showPreview: false }}
              height={330}
              width={330}
              onEmojiClick={handleEmoji}
            />
          </div>
        )}
      </div>

      <div className=" bg-white shrink-0 w-full py-1 px-1 flex gap-6  rounded-bl-2xl rounded-br-3xl rounded-tr-3xl rounded-tl-2xl ">
        <input
          value={message}
          onKeyDown={(x) => {
            if (x.key === "Enter") handleSendMsg();
          }}
          onChange={(x) => setMessage(x.target.value)}
          placeholder="Type here..."
          className="focus:outline-none w-full px-6"
          type="text"
        />
        <div className="flex text-[#00000055]  items-center justify-center gap-3">
          <button
            onClick={() => setShowEmoji(!showEmoji)}
            className="cursor-pointer"
          >
            <FontAwesomeIcon
              className={`text-[20px]  ${showEmoji ? "text-black" : "text-[#00000085]"}`}
              icon={faFaceGrinWide}
            />
          </button>
          <button
            onClick={handleSendMsg}
            className=" px-5 cursor-pointer flex items-center gap-2 py-2 rounded-full  text-white bg-[#EB4338]"
          >
            Send <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatSection;
