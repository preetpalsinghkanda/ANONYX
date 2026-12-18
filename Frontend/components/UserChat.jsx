import React from "react";
import img from "../src/data/images"

const UserChat = ({ name, photo = 5, active = false, unread = 0, onClick, lastMsg, time }) => {
  return (
    <div className=" w-full mt-2">
      <div onClick={onClick} className={`flex cursor-pointer hover:bg-[#D6E3E6] py-3 rounded-2xl px-4 items-center justify-between ${active ? "bg-[#D6E3E6]" : ""}`}>
        <div className="flex gap-3 items-center ">
          <div className="h-13 w-13 overflow-hidden rounded-full">
            <img className="h-full w-full object-cover" src={img[photo]?.url} />
          </div>
          <div>
            <span className={`text-[700] ${name==="Deleted"? "text-red-400": ""} font-fira`}>{name}</span>
            <p className="text-black/70">{lastMsg}</p>
          </div>
        </div>
        <div className="flex gap-1 font-fira flex-col items-center">

          {time &&
            <span className="text-[12px] text-black/50">{time}</span>}
          {unread > 0 && (
            <span className="rounded-full bg-[#EB6440] text-white  h-4 flex items-center justify-center w-4 text-[12px]">
              {unread}
            </span>)}
        </div>
      </div>
    </div>
  );
};

export default UserChat;
