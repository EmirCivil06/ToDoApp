import { BsPlusSquare, BsPlusSquareFill } from "react-icons/bs";
import { useState } from "react";

export default function AddTaskBtn() {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="pt-1 pb-1 p-2 cursor-pointer transition-[0.7s] flex items-center gap-3 select-none"
    >{isHovered ? <BsPlusSquareFill size={"clamp(1.2rem,1.2vw,1.6rem)"}/>: <BsPlusSquare size={"clamp(1.2rem,1.2vw,1.6rem)"}/>} Ekle...</button>
  );
}
