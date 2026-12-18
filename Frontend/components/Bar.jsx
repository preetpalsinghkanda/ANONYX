import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBarsStaggered,
  faFingerprint,
  faComment,
  faGear,
  faUser,
  faSliders,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import socket from "../src/lib/socket";

const Bar = ({ setBar, bar, role }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");

    socket.disconnect();

    toast.success("Logged out !");

    navigate("/login");
  };

  return (
    <div className=" w-16 h-150 bg-[#497175] rounded-2xl flex flex-col justify-between py-10">
      <div className="flex flex-col text-[27px] justify-center items-center gap-10">
        <button onClick={()=>{
          if(role !== "admin"){
            toast.error("Admin only:")
          }else{
            setBar("admin")
          }
        }} className={``}><FontAwesomeIcon  style={{filter: `drop-shadow(0px 0px ${bar === "admin"?"4px": "0px"} black)`}} className={` ${bar=== "admin" ? "text-[#ffffff]":"text-black/70"} cursor-pointer `} icon={faFingerprint} /></button>
        <FontAwesomeIcon onClick={()=>setBar("msg")} style={{filter: `drop-shadow(0px 0px ${bar === "msg"?"4px": "0px"} black)`}} className={` ${bar=== "msg" ? "text-[#ffffff]":"text-black/70"} cursor-pointer `} icon={faComment} />
        <FontAwesomeIcon onClick={()=>setBar("setting")} style={{filter: `drop-shadow(0px 0px ${bar === "setting"?"4px": "0px"} black)`}} className={` ${bar=== "setting" ? "text-[#ffffff]":"text-black/70"} cursor-pointer `} icon={faGear} />
        {/* <FontAwesomeIcon
          style={{
            filter: "drop-shadow(0px 0px 4px black)",
          }}
          className={` text-[#ffffff]`}
          icon={}
        /> */}
        {/* <FontAwesomeIcon className="text-black/70" icon={faSliders} /> */}
        {/* <FontAwesomeIcon className="text-black/70" icon={faUser} /> */}
        {/* <FontAwesomeIcon className="text-black/70" icon={faGear} /> */}
      </div>

      <div className="text-[27px] cursor-pointer flex items-center justify-center">
        <FontAwesomeIcon
          onClick={handleLogout}
          className="text-white/70"
          icon={faRightFromBracket}
        />
      </div>
    </div >
  );
};

export default Bar;
