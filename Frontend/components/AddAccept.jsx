import React, { useState } from "react";
import UserChat from "./UserChat";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faXmark,
  faCheck,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import img from "../src/data/images";

const AddAccept = () => {
  const [option, setOption] = useState("add");

  return (
    <div className=" pl-5 flex flex-col h-full mon-h-0   flex-1 ">
      <div className="font-fira mb-4 font-[500] bg-white rounded-xl py-3 flex justify-evenly">
        <span
          onClick={() => setOption("add")}
          className={`${option === "add" ? "bg-[#EFF5F5]" : ""} duration-300 transition-all cursor-pointer rounded-lg py-1 px-5`}
        >
          Add Chat
        </span>
        <span
          onClick={() => setOption("req")}
          className={` ${option === "req" ? "bg-[#EFF5F5]" : ""} py-1 px-5 rounded-lg  duration-300 transition-all cursor-pointer`}
        >
          Request
        </span>
      </div>

      {option === "req" ? (
        <div className="overflow-y-auto min-h-0">
          {/* <UserChat /> */}
          <div className="flex bg-[#D6E3E6] rounded-2xl justify-between  py-3 px-4">
            <div className="flex gap-3">
              <div className=" border rounded-full h-13 w-13 overflow-hidden ">
                <img
                  className="overflow-hidden object-cover w-full h-full"
                  src={img[4].url}
                  alt=""
                />
              </div>
              <div className="flex flex-col justify-center  gap-1">
                <span className="font-fira">David Jason</span>
                <p className="text-xs text-[#0000008d] font-bold cursor-pointer  flex items-center">
                  View Note
                </p>
              </div>
            </div>
            <div className="gap-1 flex flex-col">
              <div className="border  cursor-pointer bg-[#008000af] py-1 text-white flex items-center justify-center rounded-full px-3 ">
                <FontAwesomeIcon icon={faCheck} />
              </div>
              <div className=" bg-[#ff0000bd] text-white flex items-center justify-center cursor-pointer rounded-full px-3 py-1">
                <FontAwesomeIcon icon={faXmark} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 min-h-0 flex-1 items-center justify-center">
          <div className="flex gap-6 items-center justify-center border-2 border-white rounded-xl py-2 px-6 w-fit">
            <input
              maxLength={6}
              className="tracking-[9px] flex items-center justify-center font-extrabold text-2xl w-42 outline-none uppercase font-fira "
              type="text"
            />
            <span className="cursor-pointer text-[#497175]  text-2xl">
              <FontAwesomeIcon className="" icon={faMagnifyingGlass} />
            </span>
          </div>

          <div className=" w-full min-h-0 flex-1 rounded-2xl">
            <div className="flex bg-[#D6E3E6] rounded-2xl justify-between  py-3 px-4">
              <div className="flex gap-3">
                <div className="  rounded-full h-13 w-13 overflow-hidden ">
                  <img
                    className="overflow-hidden object-cover w-full h-full"
                    src={img[4].url}
                    alt=""
                  />
                </div>
                <div className="flex flex-col justify-center  gap-1">
                  <span className="font-fira">David Jason</span>
                  <p className="text-xs tracking-[2px] text-[#0000008d] font-bold cursor-pointer  flex items-center">
                    BGMK4T
                  </p>
                </div>
              </div>
              <div className="gap-1 text-[#335d61] cursor-pointer items-center justify-center text-xl rounded-full px-4 flex flex-col">
                <FontAwesomeIcon icon={faPlus} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddAccept;
