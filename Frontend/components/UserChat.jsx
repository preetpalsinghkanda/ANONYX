import React from "react";
import img from "../src/data/images"

const UserChat = () => {
  return (
    <div className=" w-full mt-2">
      <div className="flex cursor-pointer hover:bg-[#D6E3E6] py-3 rounded-2xl px-4 items-center justify-between ">
        <div className="flex gap-3 items-center ">
          <div className="h-13 w-13 overflow-hidden rounded-full">
            <img className="h-full w-full object-cover" src={img[4].url} />
          </div>
          <div>
            <span className="text-[700] font-fira">Donald</span>
            <p className="text-black/70">Yes! i will be there</p>
          </div>
        </div>
        <div className="flex gap-1 font-fira flex-col items-center">
          <span className="text-[12px] text-black/50">09:30</span>
          <span className="rounded-full bg-[#EB6440] text-white  h-4 flex items-center justify-center w-4 text-[12px]">
            2
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserChat;
