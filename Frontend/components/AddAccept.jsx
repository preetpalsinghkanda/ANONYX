import React, { useState } from "react";
import UserChat from "./UserChat";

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
          <UserChat />
        </div>
      ) : (
        <div className="border"></div>
      )}
    </div>
  );
};

export default AddAccept;
